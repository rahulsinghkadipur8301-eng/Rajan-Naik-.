import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';
import { useMotion } from '../../contexts/MotionContext';

/**
 * Lightweight transparent Three.js saffron silk + brass contour ribbon along the outer edges.
 * Stays strictly away from the hero face, hands, typography, and controls.
 * Falls back cleanly to a delicate static SVG contour if WebGL is unavailable or lost.
 */
export const SilkRibbonCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isPaused } = useMotion();
  const isPausedRef = useRef(isPaused);
  const [fallbackSvg, setFallbackSvg] = useState(false);
  const location = useLocation();
  const routeShiftRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    // Subtle phase shift across routes so the contour adapts quietly
    const map: Record<string, number> = {
      '/': 0,
      '/journey': 0.55,
      '/development': 1.15,
      '/work': 1.15,
      '/gallery': 1.75,
      '/contact': 2.35,
    };
    routeShiftRef.current = map[location.pathname] ?? 0.8;
  }, [location.pathname]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setFallbackSvg(true);
      return;
    }

    const getDpr = () => (window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setPixelRatio(getDpr());
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackSvg(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;

    // Subdivided saffron silk ribbon along the outer right/bottom-left edge
    const SEGMENTS = 72;
    const ribbonWidth = 0.018;
    const positions = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const indices: number[] = [];
    for (let i = 0; i < SEGMENTS; i++) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }

    const silkGeo = new THREE.BufferGeometry();
    silkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    silkGeo.setIndex(indices);

    const silkMat = new THREE.MeshBasicMaterial({
      color: 0xf47a20,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const silkMesh = new THREE.Mesh(silkGeo, silkMat);
    scene.add(silkMesh);

    // Fine brass hairline following the exact same curve
    const brassPositions = new Float32Array((SEGMENTS + 1) * 3);
    const brassGeo = new THREE.BufferGeometry();
    brassGeo.setAttribute('position', new THREE.BufferAttribute(brassPositions, 3));
    const brassMat = new THREE.LineBasicMaterial({
      color: 0xaf8647,
      transparent: true,
      opacity: 0.55,
    });
    const brassLine = new THREE.Line(brassGeo, brassMat);
    scene.add(brassLine);

    // Second quiet counterpart hairline along outer left edge
    const leftPositions = new Float32Array((SEGMENTS + 1) * 3);
    const leftGeo = new THREE.BufferGeometry();
    leftGeo.setAttribute('position', new THREE.BufferAttribute(leftPositions, 3));
    const leftMat = new THREE.LineBasicMaterial({
      color: 0xaf8647,
      transparent: true,
      opacity: 0.28,
    });
    const leftLine = new THREE.Line(leftGeo, leftMat);
    scene.add(leftLine);

    let scrollProgress = 0;
    let targetScroll = 0;
    let routePhase = 0;
    let time = 0;

    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = window.scrollY / max;
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const onResize = () => {
      if (!renderer) return;
      renderer.setPixelRatio(getDpr());
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const updateGeometry = (t: number, sp: number, rp: number) => {
      const sPos = silkGeo.attributes.position as THREE.BufferAttribute;
      const bPos = brassGeo.attributes.position as THREE.BufferAttribute;
      const lPos = leftGeo.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS; // 0 bottom -> 1 top
        const y = -1.08 + u * 2.16;

        // Right outer edge graceful curve (stays strictly in outer 10–14% margin!)
        const rx =
          0.91 -
          0.075 * Math.sin(u * Math.PI * 1.15 + sp * 1.6 + rp) -
          0.018 * Math.sin(u * Math.PI * 2.6 + t * 0.45);
        const rw = ribbonWidth * (0.45 + 0.55 * Math.sin(u * Math.PI));

        sPos.setXYZ(i * 2, rx - rw, y, 0);
        sPos.setXYZ(i * 2 + 1, rx + rw * 0.4, y, 0);
        bPos.setXYZ(i, rx - rw * 1.45, y, 0.01);

        // Quiet left outer edge counterpart line
        const lx =
          -0.96 +
          0.032 * Math.sin(u * Math.PI * 1.1 + sp * 1.3 + rp * 0.7 + 0.8) +
          0.008 * Math.cos(u * Math.PI * 2.1 - t * 0.35);
        lPos.setXYZ(i, lx, y, 0.01);
      }
      sPos.needsUpdate = true;
      bPos.needsUpdate = true;
      lPos.needsUpdate = true;
    };

    // Draw initial crisp frame immediately
    updateGeometry(0, 0, routeShiftRef.current);
    renderer.render(scene, camera);

    let rafId = 0;
    let lastNow = performance.now();
    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      if (!isPausedRef.current && renderer) {
        time += dt;
        scrollProgress += (targetScroll - scrollProgress) * Math.min(1, dt * 6);
        routePhase += (routeShiftRef.current - routePhase) * Math.min(1, dt * 4);
        updateGeometry(time, scrollProgress, routePhase);
        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);
      renderer?.domElement.removeEventListener('webglcontextlost', onContextLost);
      silkGeo.dispose();
      silkMat.dispose();
      brassGeo.dispose();
      brassMat.dispose();
      leftGeo.dispose();
      leftMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackSvg) {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          d="M 1380 -20 C 1290 220, 1345 640, 1388 920"
          fill="none"
          stroke="#F47A20"
          strokeWidth="12"
          strokeOpacity="0.22"
        />
        <path
          d="M 1368 -20 C 1278 220, 1333 640, 1376 920"
          fill="none"
          stroke="#AF8647"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path
          d="M 52 -20 C 110 280, 72 620, 48 920"
          fill="none"
          stroke="#AF8647"
          strokeWidth="1"
          strokeOpacity="0.28"
        />
      </svg>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    />
  );
};

export default SilkRibbonCanvas;
