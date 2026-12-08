"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useRef, type RefObject } from "react";
import { MathUtils, type Group } from "three";

type Pointer = { x: number; y: number };
const model = "/models/shivam-relief.glb";

function Relief({ pointer, onReady }: { pointer: RefObject<Pointer>; onReady: () => void }) {
  const { scene } = useGLTF(model);
  const ref = useRef<Group>(null);
  const ready = useRef(false);

  useFrame(({ clock }, delta) => {
    const group = ref.current;
    if (!group) return;
    const t = clock.elapsedTime;
    group.rotation.y = MathUtils.damp(group.rotation.y, pointer.current.x * 0.13, 5, delta);
    group.rotation.x = MathUtils.damp(group.rotation.x, pointer.current.y * -0.09, 5, delta);
    group.scale.y = 1 + Math.sin(t * 1.65) * 0.005;
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return <group ref={ref}><primitive object={scene} /></group>;
}

export default function AvatarScene({ visible, pointer, onReady, onUnavailable }: {
  visible: boolean;
  pointer: RefObject<Pointer>;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    element?.addEventListener("webglcontextlost", onUnavailable, true);
    return () => element?.removeEventListener("webglcontextlost", onUnavailable, true);
  }, [onUnavailable]);

  return (
    <div className="avatar-canvas" ref={root}>
      <Canvas
        camera={{ position: [0, 0, 3.48], fov: 32 }}
        dpr={[1, 1.35]}
        frameloop={visible ? "always" : "never"}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        flat
        fallback={null}
        aria-hidden="true"
      >
        <Suspense fallback={null}><Relief pointer={pointer} onReady={onReady} /></Suspense>
      </Canvas>
    </div>
  );
}
