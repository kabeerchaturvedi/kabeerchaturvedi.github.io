"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Color, MathUtils, Object3D, type Group, type InstancedMesh } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { cells, columns, rows } from "./monogram";

const depth = 2;
const introSeconds = 1.5;
const pushRadius = 3;

/** Repeatable noise from 0 to 1, so the blocks scatter the same way every time. */
function noise(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

const blocks = Array.from({ length: depth }, (_, layer) => layer).flatMap((layer) =>
  cells.map(({ letter, row, column }, index) => {
    const seed = layer * cells.length + index;
    const angle = noise(seed) * Math.PI * 2;
    const distance = 6 + noise(seed + 500) * 14;
    return {
      color: letter === 0 ? "#ffffff" : "#2a0a13",
      x: column - (columns - 1) / 2,
      y: (rows - 1) / 2 - row,
      z: -layer,
      away: [Math.cos(angle) * distance, Math.sin(angle) * distance, noise(seed + 900) * 10 - 3],
      spin: [noise(seed + 1300) * 6 - 3, noise(seed + 1700) * 6 - 3],
      delay: (column / columns) * 0.5 + noise(seed + 2100) * 0.4,
    };
  }),
);

function Monogram({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const mesh = useRef<InstancedMesh>(null);
  const push = useRef(new Float32Array(blocks.length));
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const elapsed = useRef(0);
  const helper = useMemo(() => new Object3D(), []);
  const geometry = useMemo(() => new RoundedBoxGeometry(0.94, 0.94, 0.94, 3, 0.1), []);
  const { width, height } = useThree((state) => state.viewport);
  const canvas = useThree((state) => state.gl.domElement);

  const wide = width > height;
  const scale = wide
    ? Math.min((width * 0.42) / columns, (height * 0.52) / rows)
    : Math.min((width * 0.78) / columns, (height * 0.36) / rows);
  const x = wide ? width * 0.23 : 0;
  const y = wide ? height * 0.04 : height * 0.22;

  useLayoutEffect(() => {
    const color = new Color();
    blocks.forEach((block, index) => mesh.current?.setColorAt(index, color.set(block.color)));
    if (mesh.current?.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  }, []);

  useEffect(() => {
    // Listen on the window because the greeting sits on top of the canvas.
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.current = {
        x: ((event.clientX - box.left) / box.width - 0.5) * 2,
        y: (0.5 - (event.clientY - box.top) / box.height) * 2,
      };
    };
    const leave = () => {
      pointer.current = null;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [canvas]);

  useFrame((_, frame) => {
    if (!group.current || !mesh.current) return;
    // A long pause, such as a hidden tab, must not make the blocks jump.
    const delta = Math.min(frame, 0.05);
    elapsed.current += delta;
    const time = elapsed.current;
    const aim = still ? null : pointer.current;
    const scrolled = still ? 0 : MathUtils.smoothstep(window.scrollY / window.innerHeight, 0.05, 1);

    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, -0.32 + (aim?.x ?? 0) * 0.22, 4, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.14 - (aim?.y ?? 0) * 0.16, 4, delta);

    const aimX = aim ? ((aim.x * width) / 2 - x) / scale : Infinity;
    const aimY = aim ? ((aim.y * height) / 2 - y) / scale : Infinity;

    blocks.forEach((block, index) => {
      const arrived = still ? 1 : MathUtils.clamp((time - block.delay) / introSeconds, 0, 1);
      const apart = Math.max((1 - arrived) ** 4, scrolled);
      const near = Math.max(0, 1 - Math.hypot(block.x - aimX, block.y - aimY) / pushRadius);
      push.current[index] = MathUtils.damp(push.current[index], near * near, 6, delta);
      const lift = push.current[index] * 2.4;
      const wave = still ? 0 : Math.sin(time * 1.4 + block.x * 0.45 + block.y * 0.3) * 0.16;

      helper.position.set(
        block.x + block.away[0] * apart,
        block.y + block.away[1] * apart,
        block.z + block.away[2] * apart + wave + lift,
      );
      helper.rotation.set(
        block.spin[0] * apart + push.current[index] * 0.7,
        block.spin[1] * apart + push.current[index] * 0.7,
        0,
      );
      helper.updateMatrix();
      mesh.current?.setMatrixAt(index, helper.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} position={[x, y, 0]} rotation={[0.14, -0.32, 0]} scale={scale}>
      <instancedMesh ref={mesh} args={[geometry, undefined, blocks.length]} castShadow receiveShadow frustumCulled={false}>
        <meshStandardMaterial roughness={0.38} />
      </instancedMesh>
    </group>
  );
}

export default function Blocks({ still, visible }: { still: boolean; visible: boolean }) {
  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 20], fov: 32 }}
      frameloop={!visible ? "never" : still ? "demand" : "always"}
    >
      <hemisphereLight args={["#ffffff", "#d4143f", 1.5]} />
      <directionalLight
        position={[-7, 9, 12]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-far={45}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
      />
      <Monogram still={still} />
      <mesh position={[0, 0, -2.6]} receiveShadow>
        <planeGeometry args={[60, 40]} />
        <shadowMaterial color="#5c0018" opacity={0.42} />
      </mesh>
    </Canvas>
  );
}
