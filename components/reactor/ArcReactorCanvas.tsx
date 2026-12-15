'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  computeReactorOffsets,
  dampValue,
  isSoftwareWebGLRendererName,
} from '@/lib/reactor-kinematics';

interface ArcReactorCanvasProps {
  explodedFactor: number;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onWebGLUnavailable: () => void;
  onRendererReady?: (info: { isSoftwareGl: boolean }) => void;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 110 + Math.floor(((Math.sin(y * 0.7) + 1) * 0.5) * 35);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let i = 0; i < 180; i++) {
      const y = (i * 19) % 256;
      const x = (i * 53) % 256;
      const len = 30 + (i % 60);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(220,220,220,0.16)' : 'rgba(60,60,60,0.16)';
      ctx.fillRect(x, y, len, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  return texture;
}

function detectSoftwareGl(): { available: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { available: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { available: true, isSoftwareGl: isSoftwareWebGLRendererName(gpu) };
  } catch {
    return { available: false, isSoftwareGl: false };
  }
}

export function ArcReactorCanvas({
  explodedFactor,
  scrollProgressRef,
  reducedMotion,
  onWebGLUnavailable,
  onRendererReady,
}: ArcReactorCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const explodedRef = useRef(explodedFactor);
  const reducedMotionRef = useRef(reducedMotion);
  const scrollRef = useRef(scrollProgressRef);
  const onUnavailableRef = useRef(onWebGLUnavailable);
  const onReadyRef = useRef(onRendererReady);

  useEffect(() => {
    explodedRef.current = explodedFactor;
  }, [explodedFactor]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    scrollRef.current = scrollProgressRef;
  }, [scrollProgressRef]);

  useEffect(() => {
    onUnavailableRef.current = onWebGLUnavailable;
    onReadyRef.current = onRendererReady;
  }, [onWebGLUnavailable, onRendererReady]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const probe = detectSoftwareGl();
    if (!probe.available) {
      onUnavailableRef.current();
      return;
    }

    const isSoftwareGl = probe.isSoftwareGl;
    onReadyRef.current?.({ isSoftwareGl });

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onUnavailableRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x10151d, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.55, 0.32, 6.35);
    camera.lookAt(0, -0.18, 0);

    // Warm key + cool hemisphere + core cyan + subtle gold rim
    const hemiLight = new THREE.HemisphereLight(0x8fd6ea, 0x10151d, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(4.5, 5.5, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -3.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd7a84b, 0.9);
    rimLight.position.set(-4.5, -2.5, -4);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x55c9df, 2.8, 7.5, 2);
    coreLight.position.set(0, 0, 0.7);
    scene.add(coreLight);

    // Procedural brushed texture
    const brushedMap = createBrushedMetalTexture();
    brushedMap.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Materials (varied roughness/metalness for mechanical clarity)
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8dee5,
      metalness: 0.92,
      roughness: 0.24,
      anisotropy: 0.85,
      bumpMap: brushedMap,
      bumpScale: 0.012,
      roughnessMap: brushedMap,
    });

    const graphiteHousingMat = new THREE.MeshStandardMaterial({
      color: 0x1b2330,
      metalness: 0.72,
      roughness: 0.56,
      bumpMap: brushedMap,
      bumpScale: 0.008,
    });

    const starkGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd7a84b,
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2,
    });

    const armorRedMat = new THREE.MeshPhysicalMaterial({
      color: 0xb52b32,
      metalness: 0.58,
      roughness: 0.34,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    });

    const cyanCoreMat = new THREE.MeshStandardMaterial({
      color: 0x55c9df,
      emissive: 0x55c9df,
      emissiveIntensity: 1.75,
      roughness: 0.18,
      metalness: 0.1,
    });

    const glassContainmentMat = new THREE.MeshPhysicalMaterial({
      color: 0xdcf6fc,
      metalness: 0,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 1,
      ior: 1.52,
      thickness: 0.4,
      clearcoat: 1,
      depthWrite: false,
    });

    // Root Reactor Group
    const reactorRoot = new THREE.Group();
    scene.add(reactorRoot);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometriesToDispose.push(geo);
      return geo;
    };

    // 1. Outer Rotating Titanium Assembly
    const outerAssemblyGroup = new THREE.Group();
    reactorRoot.add(outerAssemblyGroup);

    const outerBezelProfile = [
      new THREE.Vector2(1.48, -0.24),
      new THREE.Vector2(1.78, -0.24),
      new THREE.Vector2(1.86, -0.14),
      new THREE.Vector2(1.86, 0.14),
      new THREE.Vector2(1.74, 0.24),
      new THREE.Vector2(1.52, 0.24),
      new THREE.Vector2(1.48, 0.14),
    ];
    const outerBezelGeo = registerGeo(new THREE.LatheGeometry(outerBezelProfile, 48));
    outerBezelGeo.rotateX(Math.PI / 2);
    const outerBezelMesh = new THREE.Mesh(outerBezelGeo, titaniumMat);
    outerBezelMesh.castShadow = !isSoftwareGl;
    outerBezelMesh.receiveShadow = !isSoftwareGl;
    outerAssemblyGroup.add(outerBezelMesh);

    const rearStatorPlateGeo = registerGeo(new THREE.RingGeometry(0.45, 1.5, 48));
    const rearStatorPlate = new THREE.Mesh(rearStatorPlateGeo, graphiteHousingMat);
    rearStatorPlate.position.z = -0.2;
    outerAssemblyGroup.add(rearStatorPlate);

    // 12 radial machined caliper brackets + Armor Red accent ribs
    const bracketGeo = registerGeo(new THREE.BoxGeometry(0.16, 0.32, 0.54));
    const accentRibGeo = registerGeo(new THREE.BoxGeometry(0.055, 0.22, 0.58));
    const bracketInst = new THREE.InstancedMesh(bracketGeo, graphiteHousingMat, 12);
    const accentInst = new THREE.InstancedMesh(accentRibGeo, armorRedMat, 12);
    const boltGeo = registerGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.08, 6));
    boltGeo.rotateX(Math.PI / 2);
    const boltInst = new THREE.InstancedMesh(boltGeo, titaniumMat, 24);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const r = 1.66;
      dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0.02);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bracketInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(Math.cos(angle) * 1.72, Math.sin(angle) * 1.72, 0.03);
      dummy.updateMatrix();
      accentInst.setMatrixAt(i, dummy.matrix);
    }
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2 + Math.PI / 24;
      dummy.position.set(Math.cos(angle) * 1.62, Math.sin(angle) * 1.62, 0.24);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      boltInst.setMatrixAt(i, dummy.matrix);
    }
    bracketInst.instanceMatrix.needsUpdate = true;
    accentInst.instanceMatrix.needsUpdate = true;
    boltInst.instanceMatrix.needsUpdate = true;
    bracketInst.computeBoundingSphere();
    accentInst.computeBoundingSphere();
    boltInst.computeBoundingSphere();
    outerAssemblyGroup.add(bracketInst, accentInst, boltInst);

    // 2. Secondary Counter-Rotating Turbine Rings
    const turbineRingGroup = new THREE.Group();
    reactorRoot.add(turbineRingGroup);

    const turbineCarrierGeo = registerGeo(new THREE.TorusGeometry(1.25, 0.065, 16, 48));
    const turbineCarrier = new THREE.Mesh(turbineCarrierGeo, starkGoldMat);
    turbineRingGroup.add(turbineCarrier);

    const vaneGeo = registerGeo(new THREE.BoxGeometry(0.06, 0.26, 0.14));
    const vaneInst = new THREE.InstancedMesh(vaneGeo, titaniumMat, 24);
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 1.24, Math.sin(angle) * 1.24, 0);
      dummy.rotation.set(0.32, 0, angle + Math.PI / 2);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      vaneInst.setMatrixAt(i, dummy.matrix);
    }
    vaneInst.instanceMatrix.needsUpdate = true;
    vaneInst.computeBoundingSphere();
    turbineRingGroup.add(vaneInst);

    // 3. Detailed Toroidal Coil Assembly
    const coilAssemblyGroup = new THREE.Group();
    reactorRoot.add(coilAssemblyGroup);

    const torusCoreGeo = registerGeo(new THREE.TorusGeometry(0.92, 0.11, 20, 48));
    const torusCoreMesh = new THREE.Mesh(torusCoreGeo, graphiteHousingMat);
    coilAssemblyGroup.add(torusCoreMesh);

    const glowRingGeo = registerGeo(new THREE.TorusGeometry(0.92, 0.032, 12, 48));
    const glowRingMesh = new THREE.Mesh(glowRingGeo, cyanCoreMat);
    glowRingMesh.position.z = 0.08;
    coilAssemblyGroup.add(glowRingMesh);

    const coilWrapGeo = registerGeo(new THREE.TorusGeometry(0.145, 0.034, 12, 24));
    const coilWrapInst = new THREE.InstancedMesh(coilWrapGeo, starkGoldMat, 20);
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 0.92, Math.sin(angle) * 0.92, 0);
      dummy.rotation.set(Math.PI / 2, 0, angle);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      coilWrapInst.setMatrixAt(i, dummy.matrix);
    }
    coilWrapInst.instanceMatrix.needsUpdate = true;
    coilWrapInst.computeBoundingSphere();
    coilAssemblyGroup.add(coilWrapInst);

    // 4. Central Cyan Energy Core + Containment Lens
    const innerCoreGroup = new THREE.Group();
    reactorRoot.add(innerCoreGroup);

    const coreDiscGeo = registerGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.18, 32));
    coreDiscGeo.rotateX(Math.PI / 2);
    const coreDisc = new THREE.Mesh(coreDiscGeo, cyanCoreMat);
    innerCoreGroup.add(coreDisc);

    // Precision triangular containment iris (extruded)
    const irisShape = new THREE.Shape();
    const outerR = 0.56;
    const innerR = 0.36;
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3 + Math.PI / 2;
      const x = Math.cos(a) * outerR;
      const y = Math.sin(a) * outerR;
      if (i === 0) irisShape.moveTo(x, y);
      else irisShape.lineTo(x, y);
    }
    irisShape.closePath();

    const holePath = new THREE.Path();
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3 + Math.PI / 2;
      const x = Math.cos(a) * innerR;
      const y = Math.sin(a) * innerR;
      if (i === 0) holePath.moveTo(x, y);
      else holePath.lineTo(x, y);
    }
    holePath.closePath();
    irisShape.holes.push(holePath);

    const irisGeo = registerGeo(
      new THREE.ExtrudeGeometry(irisShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 2,
      })
    );
    irisGeo.translate(0, 0, 0.07);
    const irisMesh = new THREE.Mesh(irisGeo, titaniumMat);
    innerCoreGroup.add(irisMesh);

    const lensGeo = registerGeo(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 36));
    lensGeo.rotateX(Math.PI / 2);
    const lensMesh = new THREE.Mesh(lensGeo, glassContainmentMat);
    lensMesh.position.z = 0.2;
    lensMesh.renderOrder = 5;
    innerCoreGroup.add(lensMesh);

    // 5. Ambient Micro-Particles
    const particleCount = 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2 * 3;
      const rad = 0.65 + ((i * 37) % 100) / 100 * 1.45;
      particlePositions[i * 3] = Math.cos(theta) * rad;
      particlePositions[i * 3 + 1] = Math.sin(theta) * rad;
      particlePositions[i * 3 + 2] = (((i * 19) % 100) / 100 - 0.5) * 1.1;
    }
    const particleGeo = registerGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x55c9df,
      size: 0.028,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    reactorRoot.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking (normalized -1..1)
    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    // Context lost / restored safety
    const handleContextLost = (event: Event) => {
      event.preventDefault();
    };
    const handleContextRestored = () => {
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // ResizeObserver for crisp layout transitions
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Damped state
    let dampedExploded = explodedRef.current;
    let dampedScroll = scrollRef.current.current;
    let dampedRotX = 0;
    let dampedRotY = 0;
    let dampedCamX = 0.55;
    let dampedCamY = 0.32;
    let dampedCamZ = 6.35;

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const isReduced = reducedMotionRef.current;
      dampedExploded = dampValue(dampedExploded, explodedRef.current, 7, dt);
      dampedScroll = dampValue(dampedScroll, scrollRef.current.current, 6, dt);

      const targets = computeReactorOffsets({
        scrollProgress: dampedScroll,
        pointerX,
        pointerY,
        explodedFactor: dampedExploded,
        reducedMotion: isReduced,
      });

      dampedRotX = dampValue(dampedRotX, targets.parallaxRotX, 5, dt);
      dampedRotY = dampValue(dampedRotY, targets.parallaxRotY, 5, dt);
      dampedCamX = dampValue(dampedCamX, targets.cameraX, 5, dt);
      dampedCamY = dampValue(dampedCamY, targets.cameraY, 5, dt);
      dampedCamZ = dampValue(dampedCamZ, targets.cameraZ, 5, dt);

      reactorRoot.rotation.x = dampedRotX;
      reactorRoot.rotation.y = dampedRotY;

      outerAssemblyGroup.position.z = targets.outerHousingZ;
      turbineRingGroup.position.z = targets.turbineRingZ;
      coilAssemblyGroup.position.z = targets.coilAssemblyZ;
      innerCoreGroup.position.z = targets.innerCoreZ;

      if (!isReduced) {
        outerAssemblyGroup.rotation.z += dt * 0.14;
        turbineRingGroup.rotation.z -= dt * 0.36;
        coilAssemblyGroup.rotation.z += dt * 0.07;
        particles.rotation.z += dt * 0.09;
        const pulse = 1.65 + Math.sin(now * 0.0024) * 0.22;
        cyanCoreMat.emissiveIntensity = pulse;
        coreLight.intensity = 2.6 + Math.sin(now * 0.0024) * 0.35;
      }

      camera.position.set(dampedCamX, dampedCamY, dampedCamZ);
      camera.lookAt(0, -0.18, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      resizeObserver.disconnect();

      geometriesToDispose.forEach((g) => g.dispose());
      titaniumMat.dispose();
      graphiteHousingMat.dispose();
      starkGoldMat.dispose();
      armorRedMat.dispose();
      cyanCoreMat.dispose();
      glassContainmentMat.dispose();
      particleMat.dispose();
      brushedMap.dispose();
      envTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative h-full w-full"
      data-testid="reactor-webgl-canvas"
      aria-label="Interactive 3D mechanical Arc Reactor visualization"
    />
  );
}
