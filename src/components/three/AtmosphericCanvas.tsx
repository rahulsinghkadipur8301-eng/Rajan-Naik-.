import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface AtmosphericCanvasProps {
  className?: string;
}

const detectSoftwareGl = (): boolean => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
};

function createArchOutlinePoints(width: number, height: number, inset = 0): THREE.Vector3[] {
  const hw = width / 2 - inset;
  const h = height - inset;
  const springY = h * 0.56;
  const curve = new THREE.Path();
  curve.moveTo(-hw, 0);
  curve.lineTo(-hw, springY);
  curve.quadraticCurveTo(-hw * 0.92, h * 0.88, 0, h);
  curve.quadraticCurveTo(hw * 0.92, h * 0.88, hw, springY);
  curve.lineTo(hw, 0);

  return curve.getPoints(44).map((p) => new THREE.Vector3(p.x, p.y, 0));
}

export const AtmosphericCanvas: React.FC<AtmosphericCanvasProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setFallback(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight,
    );
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x071321, 0.055);

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || window.innerWidth) /
        Math.max(1, container.clientHeight || window.innerHeight),
      0.1,
      80,
    );
    camera.position.set(0.2, 1.5, 11.8);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Subtle warm/cool architectural lighting rig
    const hemi = new THREE.HemisphereLight(0xd9e6f6, 0x1a1510, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf6cfa0, 1.6);
    keyLight.position.set(7, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe87924, 0.85);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    // 1. Delicate Champagne-Gold Vasai Fort / Maharashtrian Arch Contours (no boxy slabs)
    const archGroup = new THREE.Group();
    const disposablesGeo: THREE.BufferGeometry[] = [];
    const disposablesMat: THREE.Material[] = [];

    const primaryGoldLine = new THREE.LineBasicMaterial({
      color: 0xc9a568,
      transparent: true,
      opacity: 0.2,
    });
    const innerGoldLine = new THREE.LineBasicMaterial({
      color: 0xe8d3a3,
      transparent: true,
      opacity: 0.1,
    });
    const plinthLineMat = new THREE.LineBasicMaterial({
      color: 0xc9a568,
      transparent: true,
      opacity: 0.12,
    });
    disposablesMat.push(primaryGoldLine, innerGoldLine, plinthLineMat);

    const archConfigs = [
      { x: 4.3, y: -3.5, z: -2.8, w: 4.8, h: 7.4, ry: -0.18, s: 1.0 },
      { x: 6.4, y: -3.6, z: -6.2, w: 5.4, h: 8.2, ry: -0.26, s: 1.12 },
      { x: 0.6, y: -3.8, z: -10.4, w: 6.6, h: 9.2, ry: -0.06, s: 1.2 },
    ];

    archConfigs.forEach((cfg) => {
      const sub = new THREE.Group();
      const outerGeo = new THREE.BufferGeometry().setFromPoints(
        createArchOutlinePoints(cfg.w, cfg.h, 0),
      );
      const innerGeo = new THREE.BufferGeometry().setFromPoints(
        createArchOutlinePoints(cfg.w, cfg.h, 0.34),
      );
      disposablesGeo.push(outerGeo, innerGeo);

      const outerLine = new THREE.Line(outerGeo, primaryGoldLine);
      const innerLine = new THREE.Line(innerGeo, innerGoldLine);
      sub.add(outerLine, innerLine);
      sub.position.set(cfg.x, cfg.y, cfg.z);
      sub.rotation.y = cfg.ry;
      sub.scale.setScalar(cfg.s);
      archGroup.add(sub);
    });

    // Subtle Sahyadri mountain ridge silhouette kept strictly in the lower background
    const horizonGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-18, -3.1, -6.5),
      new THREE.Vector3(-10, -2.3, -9.2),
      new THREE.Vector3(-4, -2.9, -11.0),
      new THREE.Vector3(3.5, -1.9, -12.0),
      new THREE.Vector3(10.5, -2.5, -10.0),
      new THREE.Vector3(18, -3.0, -7.2),
    ]);
    disposablesGeo.push(horizonGeo);
    const horizonLine = new THREE.Line(horizonGeo, plinthLineMat);
    archGroup.add(horizonLine);

    scene.add(archGroup);

    // 2. Low, Graceful Saffron Silk Horizon Ribbon (positioned below hero display typography)
    const ribbonSegX = 56;
    const ribbonSegY = 10;
    const ribbonGeo = new THREE.PlaneGeometry(24, 1.35, ribbonSegX, ribbonSegY);
    const ribbonBasePos = new Float32Array(ribbonGeo.attributes.position.array);
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9681c,
      emissive: 0x3b1504,
      emissiveIntensity: 0.35,
      roughness: 0.45,
      metalness: 0.16,
      clearcoat: 0.3,
      clearcoatRoughness: 0.5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.2,
    });
    disposablesGeo.push(ribbonGeo);
    disposablesMat.push(ribbonMat);

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.position.set(0.5, -2.65, -4.4);
    ribbonMesh.rotation.set(-0.55, -0.08, 0.04);
    scene.add(ribbonMesh);

    // Fine metallic gold accent thread accompanying the lower silk wave
    const threadGeo = new THREE.BufferGeometry();
    const threadCount = 64;
    const threadPositions = new Float32Array(threadCount * 3);
    for (let i = 0; i < threadCount; i++) {
      const t = i / (threadCount - 1);
      threadPositions[i * 3] = (t - 0.5) * 24;
      threadPositions[i * 3 + 1] = 0;
      threadPositions[i * 3 + 2] = 0;
    }
    threadGeo.setAttribute('position', new THREE.BufferAttribute(threadPositions, 3));
    const threadMat = new THREE.LineBasicMaterial({
      color: 0xe8d3a3,
      transparent: true,
      opacity: 0.26,
    });
    disposablesGeo.push(threadGeo);
    disposablesMat.push(threadMat);

    const goldThread = new THREE.Line(threadGeo, threadMat);
    goldThread.position.set(0.5, -2.18, -3.9);
    goldThread.rotation.set(-0.18, -0.06, 0.03);
    scene.add(goldThread);

    // 3. Restrained Champagne-Gold Atmospheric Dust Motes
    const particleCount = isSoftwareGl ? 48 : 96;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 22;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pPositions[i * 3 + 2] = -Math.random() * 12 + 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe8d3a3,
      size: 0.042,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    disposablesGeo.push(pGeo);
    disposablesMat.push(pMat);

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Reusable state outside loop (zero GC)
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetCamX = 0.2;
    let targetCamY = 1.5;
    let targetCamZ = 11.8;
    let disposed = false;
    let hidden = document.hidden;
    let pausedByOverlay = false;
    let frameId = 0;
    let timeoutId = 0;
    const startTime = performance.now();

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
      targetCamZ = 11.8 - scrollProgress * 3.8;
      targetCamY = 1.5 - scrollProgress * 1.1;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      targetCamX = 0.2 + pointerX * 0.38;
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = Math.max(1, container.clientHeight || window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onVisibility = () => {
      hidden = document.hidden;
      if (!hidden && !pausedByOverlay && !disposed) {
        scheduleNext();
      }
    };

    const onOverlayPause = (e: Event) => {
      pausedByOverlay = Boolean((e as CustomEvent<boolean>).detail);
      if (!pausedByOverlay && !hidden && !disposed) {
        scheduleNext();
      }
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('manogat-pause', onOverlayPause);
    updateScroll();

    const renderFrame = () => {
      if (disposed || hidden || pausedByOverlay) return;
      const elapsed = (performance.now() - startTime) * 0.001;

      // Subtle horizon silk undulation
      const posAttr = ribbonGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = ribbonBasePos[i];
        const by = ribbonBasePos[i + 1];
        arr[i + 2] =
          Math.sin(bx * 0.35 + elapsed * 0.45 + scrollProgress * 2.4) * 0.42 +
          Math.cos(by * 0.9 + elapsed * 0.3) * 0.1;
      }
      posAttr.needsUpdate = true;
      ribbonMesh.position.y = -2.65 + scrollProgress * 0.85;

      // Companion gold thread wave
      const tAttr = threadGeo.attributes.position as THREE.BufferAttribute;
      const tArr = tAttr.array as Float32Array;
      for (let i = 0; i < tArr.length; i += 3) {
        const tx = tArr[i];
        tArr[i + 1] = Math.sin(tx * 0.32 + elapsed * 0.48 + scrollProgress * 2.2) * 0.34;
        tArr[i + 2] = Math.cos(tx * 0.22 + elapsed * 0.36) * 0.28;
      }
      tAttr.needsUpdate = true;
      goldThread.position.y = -2.18 + scrollProgress * 0.85;

      // Architectural parallax & particle drift
      archGroup.rotation.y = pointerX * 0.035 - scrollProgress * 0.14;
      archGroup.position.y = scrollProgress * 1.1;
      particles.rotation.y = elapsed * 0.015 + pointerX * 0.03;
      particles.position.y = -pointerY * 0.25 + scrollProgress * 1.2;

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0.3, -0.5, -3.8);

      renderer.render(scene, camera);
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || hidden || pausedByOverlay) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 95);
          }
        };
        timeoutId = window.setTimeout(poll, 8);
      } else {
        timeoutId = window.setTimeout(cb, 100);
      }
    };

    const tick = () => {
      if (disposed || hidden || pausedByOverlay) return;
      renderFrame();
      scheduleNext();
    };

    const scheduleNext = () => {
      if (disposed || hidden || pausedByOverlay) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    renderFrame();
    scheduleNext();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('manogat-pause', onOverlayPause);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposablesGeo.forEach((g) => g.dispose());
      disposablesMat.forEach((m) => m.dispose());
      envTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          className="h-full w-full opacity-[0.14]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M840 900V430C840 270 980 180 1070 120C1160 180 1300 270 1300 430V900"
            stroke="#C9A568"
            strokeWidth="1.2"
          />
          <path
            d="M0 770 Q 380 690 760 740 T 1440 710"
            stroke="#E87924"
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          <path
            d="M0 800 L260 725 L520 770 L820 675 L1120 745 L1440 705"
            stroke="#E8D3A3"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="three-atmosphere-canvas"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
};
