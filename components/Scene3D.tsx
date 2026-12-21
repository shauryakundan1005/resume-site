"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Scene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
}

function createSoftParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.45, "rgba(240, 240, 240, 0.7)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function ReactiveParticles({
  scrollProgressRef,
  isMobile,
  reducedMotion,
}: Scene3DProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const prevMouseRef = useRef<{ x: number; y: number; initialized: boolean }>({
    x: 0,
    y: 0,
    initialized: false,
  });
  const fallBoostRef = useRef<number>(0);
  const count = isMobile ? 100 : 300;

  const { positions, basePositions, velocities, speeds, phases, texture } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const spd = new Float32Array(count * 2);
    const ph = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Place particles further out along the far left and right edges
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * (3.4 + Math.random() * 2.5);
      const y = (Math.random() - 0.5) * 8.4;
      const z = (Math.random() - 0.5) * 4.0 - 1.4;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      // Gentle snowfall downward drift & subtle horizontal flutter
      spd[i * 2] = (Math.random() - 0.5) * 0.003;
      spd[i * 2 + 1] = -(0.005 + Math.random() * 0.009);
      ph[i] = Math.random() * Math.PI * 2;
    }

    return {
      positions: pos,
      basePositions: base,
      velocities: vel,
      speeds: spd,
      phases: ph,
      texture: createSoftParticleTexture(),
    };
  }, [count]);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const progress = scrollProgressRef.current;
    const t = state.clock.getElapsedTime();

    pts.position.z = progress * 1.15;

    if (reducedMotion) return;

    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    // Map normalized pointer (-1..1) to particle plane world coordinates
    const mouseX = state.pointer.x * 5.2;
    const mouseY = state.pointer.y * 3.1;

    if (!prevMouseRef.current.initialized) {
      prevMouseRef.current.x = mouseX;
      prevMouseRef.current.y = mouseY;
      prevMouseRef.current.initialized = true;
    }

    const mouseVx = THREE.MathUtils.clamp(mouseX - prevMouseRef.current.x, -0.8, 0.8);
    const mouseVy = THREE.MathUtils.clamp(mouseY - prevMouseRef.current.y, -0.8, 0.8);
    const mouseSpeed = Math.hypot(mouseVx, mouseVy);
    prevMouseRef.current.x = mouseX;
    prevMouseRef.current.y = mouseY;

    // Very subtle downward breeze while mouse is moving
    const targetFallBoost = isMobile ? 0 : Math.min(0.45, mouseSpeed * 2.5);
    fallBoostRef.current = THREE.MathUtils.lerp(fallBoostRef.current, targetFallBoost, 0.08);
    const fallMultiplier = 1 + fallBoostRef.current;

    const interactRadius = isMobile ? 0 : 1.35;
    const radiusSq = interactRadius * interactRadius;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const iy = ix + 1;
      const iz = ix + 2;

      const phase = phases[i];
      const vx = speeds[i * 2] + Math.sin(t * 0.55 + phase) * 0.0028;
      const vy = speeds[i * 2 + 1] * fallMultiplier;

      // Continuously advance each particle's snowfall stream position
      basePositions[ix] += vx;
      basePositions[iy] += vy;

      // Wrap seamlessly within each side corridor so particles never enter the center
      if (basePositions[iy] < -4.2) {
        basePositions[iy] += 8.4;
        arr[iy] += 8.4;
      }
      if (basePositions[ix] > 0) {
        if (basePositions[ix] > 5.9) {
          basePositions[ix] -= 2.5;
          arr[ix] -= 2.5;
        } else if (basePositions[ix] < 3.4) {
          basePositions[ix] += 2.5;
          arr[ix] += 2.5;
        }
      } else {
        if (basePositions[ix] < -5.9) {
          basePositions[ix] += 2.5;
          arr[ix] += 2.5;
        } else if (basePositions[ix] > -3.4) {
          basePositions[ix] -= 2.5;
          arr[ix] -= 2.5;
        }
      }

      const targetX = basePositions[ix];
      const targetY = basePositions[iy];
      const targetZ = basePositions[iz] + Math.sin(t * 0.3 + phase) * 0.14;

      if (!isMobile) {
        const dx = arr[ix] - mouseX;
        const dy = arr[iy] - mouseY;
        const distSq = dx * dx + dy * dy;

        if (distSq < radiusSq && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / interactRadius;
          const force = falloff * falloff * 0.008;
          const nx = dx / dist;
          const ny = dy / dist;

          // Very minimal radial drift around the cursor
          velocities[ix] += nx * force;
          velocities[iy] += ny * force * 0.25;
          velocities[iz] += falloff * 0.003;
        }
      }

      // Smoothly follow the flowing stream with viscous damping
      velocities[ix] = (velocities[ix] + (targetX - arr[ix]) * 0.04) * 0.88;
      velocities[iy] = (velocities[iy] + (targetY - arr[iy]) * 0.04) * 0.88;
      velocities[iz] = (velocities[iz] + (targetZ - arr[iz]) * 0.04) * 0.88;

      arr[ix] += velocities[ix];
      arr[iy] += velocities[iy];
      arr[iz] += velocities[iz];
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture ?? undefined}
        size={isMobile ? 0.05 : 0.062}
        color="#f5f5f5"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function MinimalCameraRig({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  useFrame((state) => {
    const progress = scrollProgressRef.current;
    const px = reducedMotion ? 0 : state.pointer.x * 0.05;
    const py = reducedMotion ? 0 : state.pointer.y * 0.03;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, px, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      -progress * 0.22 + py,
      0.04
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      7.2 - progress * 0.95,
      0.04
    );
    state.camera.lookAt(0, 0, -1);
  });
  return null;
}

export default function Scene3D({
  scrollProgressRef,
  isMobile,
  reducedMotion,
}: Scene3DProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    >
      <Canvas
        dpr={isMobile ? [1, 1.2] : [1, 1.5]}
        eventSource={typeof document !== "undefined" ? document.documentElement : undefined}
        eventPrefix="client"
        camera={{ position: [0, 0, 7.2], fov: 42, near: 0.1, far: 30 }}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
        }}
      >
        <MinimalCameraRig
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />

        <ReactiveParticles
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
