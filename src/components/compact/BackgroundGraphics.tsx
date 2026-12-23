import React, { useEffect, useRef, useState } from 'react';

interface BackgroundGraphicsProps {
  heroActive: boolean;
  paused: boolean;
}

const FALLBACK_CURVES = Array.from({ length: 12 }, (_, idx) => {
  const y = 460 + idx * 12;
  const stroke = idx < 5 ? '#091B35' : idx % 2 === 0 ? '#BE9258' : '#EF791B';
  return {
    key: idx,
    d: `M-40 ${y} C 320 ${y - 44 + idx * 3}, 740 ${y + 38 - idx * 2}, 1480 ${y - 12}`,
    stroke,
  };
});

/**
 * Lightweight ambient silk curves using ONLY Midnight Navy, Saffron, and Champagne Gold.
 * - Mobile (< 768px), reduced motion, and low-memory devices render zero-cost crisp SVG curves
 *   so scrolling and the 4-row photo wall stay silky smooth without WebGL GPU contention.
 * - Desktop dynamically lazy-loads Three.js during idle time so it stays out of the initial JS bundle.
 */
export const BackgroundGraphics: React.FC<BackgroundGraphicsProps> = React.memo(({
  heroActive,
  paused,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ heroActive, paused });
  const [enableWebGL, setEnableWebGL] = useState(false);

  stateRef.current = { heroActive, paused };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const navMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const isLowMemory = typeof navMem === 'number' && navMem <= 4;

    if (prefersReduced || isMobile || isLowMemory) {
      setEnableWebGL(false);
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      if (cancelled || !mountRef.current) return;
      try {
        const THREE = await import('three');
        if (cancelled || !mountRef.current) return;

        const container = mountRef.current;
        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: 'low-power',
        });

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setPixelRatio(dpr);
        renderer.setClearColor(0x000000, 0);
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        setEnableWebGL(true);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
        camera.position.z = 1;

        const segments = 64;
        const waveGroup = new THREE.Group();
        const lines: {
          line: InstanceType<typeof THREE.Line>;
          baseY: number;
          amp: number;
          freq: number;
          phase: number;
          speed: number;
        }[] = [];

        const totalLines = 12;
        const palette = [0x091b35, 0x172e50, 0xbe9258, 0xef791b, 0xa94308];

        for (let i = 0; i < totalLines; i++) {
          const ratio = i / (totalLines - 1);
          const isNavy = i < 5;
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
            phase: i * 0.34,
            speed: isNavy ? 0.32 : 0.26,
          });
        }
        scene.add(waveGroup);

        const readScrollProgress = () => {
          const raw = getComputedStyle(document.documentElement).getPropertyValue('--rn-scroll-progress');
          const parsed = Number.parseFloat(raw);
          return Number.isFinite(parsed) ? parsed : 0;
        };

        const updateWaveGeometry = (t: number, progress: number) => {
          const drift = progress * 0.48;
          for (let i = 0; i < lines.length; i++) {
            const cfg = lines[i];
            const attr = cfg.line.geometry.getAttribute('position') as {
              array: Float32Array;
              needsUpdate: boolean;
            };
            const arr = attr.array;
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
        let frameAccum = 0;

        const onVis = () => {
          hidden = document.hidden;
        };
        document.addEventListener('visibilitychange', onVis);

        const onContextLost = (e: Event) => {
          e.preventDefault();
          setEnableWebGL(false);
        };
        renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

        updateWaveGeometry(0, readScrollProgress());
        renderer.render(scene, camera);

        // Cap ambient background silk wave updates to ~30fps on desktop to save battery/CPU
        const tick = (now: number) => {
          rafId = requestAnimationFrame(tick);
          if (hidden || stateRef.current.paused) {
            lastTs = now;
            return;
          }
          const dt = Math.min(0.05, (now - lastTs) / 1000);
          lastTs = now;
          frameAccum += dt;
          if (frameAccum < 0.032) return;
          time += frameAccum;
          frameAccum = 0;
          updateWaveGeometry(time, readScrollProgress());
          renderer.render(scene, camera);
        };
        rafId = requestAnimationFrame(tick);

        cleanup = () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVis);
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
          for (const cfg of lines) {
            cfg.line.geometry.dispose();
            (cfg.line.material as { dispose: () => void }).dispose();
          }
          renderer.dispose();
          if (container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        setEnableWebGL(false);
      }
    };

    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void }).requestIdleCallback;
    const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (ric) {
      idleId = ric(() => void boot(), { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(() => void boot(), 900);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && cic) cic(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup?.();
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
        className={`absolute -left-24 top-[18%] hidden h-[320px] w-[320px] opacity-30 md:block ${paused ? '' : 'rn-motif-spin'}`}
        viewBox="0 0 320 320"
        fill="none"
      >
        <ellipse cx="160" cy="160" rx="140" ry="74" stroke="#BE9258" strokeWidth="0.9" transform="rotate(-24 160 160)" />
        <ellipse cx="160" cy="160" rx="122" ry="62" stroke="#EF791B" strokeWidth="0.7" transform="rotate(-8 160 160)" />
        <ellipse cx="160" cy="160" rx="108" ry="52" stroke="#091B35" strokeWidth="0.6" transform="rotate(14 160 160)" opacity="0.45" />
      </svg>

      <svg
        className={`absolute -right-24 bottom-[10%] hidden h-[300px] w-[300px] opacity-24 md:block ${paused ? '' : 'rn-motif-spin-reverse'}`}
        viewBox="0 0 300 300"
        fill="none"
      >
        <ellipse cx="150" cy="150" rx="132" ry="66" stroke="#BE9258" strokeWidth="0.85" transform="rotate(28 150 150)" />
        <ellipse cx="150" cy="150" rx="112" ry="54" stroke="#EF791B" strokeWidth="0.65" transform="rotate(10 150 150)" />
      </svg>

      {!enableWebGL && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          {FALLBACK_CURVES.map((c) => (
            <path
              key={c.key}
              d={c.d}
              stroke={c.stroke}
              strokeWidth="1"
              opacity={0.14}
            />
          ))}
        </svg>
      )}
      <div
        ref={mountRef}
        className="absolute inset-0 h-full w-full"
        style={{ opacity: enableWebGL ? 1 : 0, transition: 'opacity 600ms ease' }}
      />
    </div>
  );
});
BackgroundGraphics.displayName = 'BackgroundGraphics';
