import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BackgroundGraphicsProps {
  scrollProgress: number; // 0..1
  heroActive: boolean;
  paused: boolean;
}

/**
 * Lightweight transparent Three.js ambient ribbons (flowing horizontal green & saffron waves
 * echoing PDF Page 01 behind the Namaste portrait) plus delicate corner gold contours.
 * Gracefully falls back to crisp inline SVG if WebGL is unavailable or reduced motion is preferred.
 */
export const BackgroundGraphics: React.FC<BackgroundGraphicsProps> = ({
  scrollProgress,
  heroActive,
  paused,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ scrollProgress, heroActive, paused });
  const [useFallback, setUseFallback] = useState(false);

  stateRef.current = { scrollProgress, heroActive, paused };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setUseFallback(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setUseFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    // Create 18 delicate horizontal ribbon lines (green + saffron/gold harmonic flow)
    const segments = 96;
    const waveGroup = new THREE.Group();
    const lines: {
      line: THREE.Line;
      baseY: number;
      amp: number;
      freq: number;
      phase: number;
      speed: number;
      colorType: 'green' | 'saffron' | 'gold';
    }[] = [];

    const totalLines = 18;
    for (let i = 0; i < totalLines; i++) {
      const ratio = i / (totalLines - 1);
      const isGreen = i < 9;
      const colorHex = isGreen ? 0x104d3e : i % 3 === 0 ? 0xd7a659 : 0xdf621d;
      const positions = new Float32Array((segments + 1) * 3);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: isGreen ? 0.22 - Math.abs(ratio - 0.25) * 0.14 : 0.24 - Math.abs(ratio - 0.72) * 0.14,
      });

      const line = new THREE.Line(geometry, material);
      waveGroup.add(line);
      lines.push({
        line,
        baseY: -0.24 + (ratio - 0.5) * 0.28,
        amp: 0.045 + (i % 5) * 0.011,
        freq: 2.2 + (i % 4) * 0.45,
        phase: i * 0.28,
        speed: isGreen ? 0.34 : 0.28,
        colorType: isGreen ? 'green' : i % 3 === 0 ? 'gold' : 'saffron',
      });
    }
    scene.add(waveGroup);

    const updateWaveGeometry = (t: number, progress: number) => {
      for (let i = 0; i < lines.length; i++) {
        const cfg = lines[i];
        const attr = cfg.line.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const drift = progress * 0.5;
        for (let s = 0; s <= segments; s++) {
          const u = s / segments;
          const x = -1.08 + u * 2.16;
          const env = Math.sin(u * Math.PI);
          const y =
            cfg.baseY +
            Math.sin(u * cfg.freq * Math.PI + t * cfg.speed + cfg.phase + drift) * cfg.amp * (0.45 + 0.55 * env) +
            Math.cos(u * 1.4 * Math.PI - t * 0.22 + cfg.phase * 0.6) * 0.028;
          arr[s * 3] = x;
          arr[s * 3 + 1] = y;
          arr[s * 3 + 2] = 0;
        }
        attr.needsUpdate = true;
      }
      // Subtly shift vertical position & opacity as user scrolls past the hero
      waveGroup.position.y = -progress * 0.14;
      const targetScale = stateRef.current.heroActive ? 1 : 0.85;
      waveGroup.scale.y += (targetScale - waveGroup.scale.y) * 0.06;
    };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let time = 0;
    let lastTs = performance.now();
    let hidden = document.hidden;

    const onVis = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // Draw initial frame
    updateWaveGeometry(0, stateRef.current.scrollProgress);
    renderer.render(scene, camera);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (hidden || stateRef.current.paused) {
        lastTs = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      time += dt;

      updateWaveGeometry(time, stateRef.current.scrollProgress);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      for (const cfg of lines) {
        cfg.line.geometry.dispose();
        (cfg.line.material as THREE.Material).dispose();
      }
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[4] overflow-hidden"
      aria-hidden="true"
      style={{
        opacity: heroActive ? 0.92 : 0.34,
        transition: 'opacity 500ms ease',
      }}
    >
      {/* Subtle static gold corner contours */}
      <svg
        className="absolute right-0 top-[68px] h-[220px] w-[220px] opacity-35"
        viewBox="0 0 220 220"
        fill="none"
        style={{ transform: `translate3d(0, ${Math.round(scrollProgress * -18)}px, 0)` }}
      >
        <path
          d="M220 20C140 34 74 96 42 190"
          stroke="#D7A659"
          strokeWidth="0.9"
          strokeDasharray="2 3"
        />
        <path
          d="M220 58C158 72 108 118 82 198"
          stroke="#D7A659"
          strokeWidth="0.7"
          opacity="0.65"
        />
      </svg>

      {useFallback ? (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          {Array.from({ length: 12 }).map((_, idx) => {
            const y = 470 + idx * 11;
            const stroke = idx < 6 ? '#104D3E' : '#DF621D';
            return (
              <path
                key={idx}
                d={`M-40 ${y} C 320 ${y - 44 + idx * 3}, 740 ${y + 38 - idx * 2}, 1480 ${y - 12}`}
                stroke={stroke}
                strokeWidth="1"
                opacity={0.14}
              />
            );
          })}
        </svg>
      ) : (
        <div ref={mountRef} className="h-full w-full" />
      )}
    </div>
  );
};
