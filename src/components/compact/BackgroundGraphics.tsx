import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BackgroundGraphicsProps {
  scrollProgress: number; // 0..1
  heroActive: boolean;
  paused: boolean;
}

/**
 * Lightweight transparent Three.js ambient silk curves using ONLY
 * Midnight Navy (#10243B / #3B4A5F), Premium Saffron (#EA741B / #DF8532),
 * and Champagne Gold (#B88746) — ZERO green.
 * Paired with rotating thin ellipse corner motifs matching Rajan_Naik_Navy reference.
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

    const segments = 96;
    const waveGroup = new THREE.Group();
    const lines: {
      line: THREE.Line;
      baseY: number;
      amp: number;
      freq: number;
      phase: number;
      speed: number;
    }[] = [];

    const totalLines = 16;
    const palette = [0x091b35, 0x172e50, 0xbe9258, 0xef791b, 0xa94308];

    for (let i = 0; i < totalLines; i++) {
      const ratio = i / (totalLines - 1);
      const isNavy = i < 7;
      const colorHex = isNavy
        ? i % 2 === 0
          ? palette[0]
          : palette[1]
        : i % 3 === 0
          ? palette[2]
          : i % 2 === 0
            ? palette[3]
            : palette[4];
      const positions = new Float32Array((segments + 1) * 3);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: isNavy ? 0.18 - Math.abs(ratio - 0.25) * 0.09 : 0.22 - Math.abs(ratio - 0.72) * 0.11,
      });

      const line = new THREE.Line(geometry, material);
      waveGroup.add(line);
      lines.push({
        line,
        baseY: -0.22 + (ratio - 0.5) * 0.28,
        amp: 0.042 + (i % 5) * 0.01,
        freq: 2.0 + (i % 4) * 0.42,
        phase: i * 0.3,
        speed: isNavy ? 0.32 : 0.26,
      });
    }
    scene.add(waveGroup);

    const updateWaveGeometry = (t: number, progress: number) => {
      for (let i = 0; i < lines.length; i++) {
        const cfg = lines[i];
        const attr = cfg.line.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const drift = progress * 0.48;
        for (let s = 0; s <= segments; s++) {
          const u = s / segments;
          const x = -1.08 + u * 2.16;
          const env = Math.sin(u * Math.PI);
          const y =
            cfg.baseY +
            Math.sin(u * cfg.freq * Math.PI + t * cfg.speed + cfg.phase + drift) *
              cfg.amp *
              (0.45 + 0.55 * env) +
            Math.cos(u * 1.35 * Math.PI - t * 0.2 + cfg.phase * 0.55) * 0.025;
          arr[s * 3] = x;
          arr[s * 3 + 1] = y;
          arr[s * 3 + 2] = 0;
        }
        attr.needsUpdate = true;
      }
      waveGroup.position.y = -progress * 0.12;
      const targetScale = stateRef.current.heroActive ? 0.85 : 1;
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
        opacity: heroActive ? 0.24 : 0.42,
        transition: 'opacity 500ms ease',
      }}
    >
      {/* Delicate rotating thin ellipse corner motifs (Navy/Copper/Gold) */}
      <svg
        className={`absolute -left-24 top-[18%] h-[320px] w-[320px] opacity-30 ${paused ? '' : 'rn-motif-spin'}`}
        viewBox="0 0 320 320"
        fill="none"
      >
        <ellipse cx="160" cy="160" rx="140" ry="74" stroke="#BE9258" strokeWidth="0.9" transform="rotate(-24 160 160)" />
        <ellipse cx="160" cy="160" rx="122" ry="62" stroke="#EF791B" strokeWidth="0.7" transform="rotate(-8 160 160)" />
        <ellipse cx="160" cy="160" rx="108" ry="52" stroke="#091B35" strokeWidth="0.6" transform="rotate(14 160 160)" opacity="0.45" />
      </svg>

      <svg
        className={`absolute -right-24 bottom-[10%] h-[300px] w-[300px] opacity-24 ${paused ? '' : 'rn-motif-spin-reverse'}`}
        viewBox="0 0 300 300"
        fill="none"
      >
        <ellipse cx="150" cy="150" rx="132" ry="66" stroke="#BE9258" strokeWidth="0.85" transform="rotate(28 150 150)" />
        <ellipse cx="150" cy="150" rx="112" ry="54" stroke="#EF791B" strokeWidth="0.65" transform="rotate(10 150 150)" />
      </svg>

      {useFallback ? (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          {Array.from({ length: 12 }).map((_, idx) => {
            const y = 460 + idx * 12;
            const stroke = idx < 5 ? '#091B35' : idx % 2 === 0 ? '#BE9258' : '#EF791B';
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
