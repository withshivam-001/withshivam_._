"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useEffect, useRef, type RefObject } from "react";
import {
  MathUtils,
  SRGBColorSpace,
  type Group,
  type PlaneGeometry,
} from "three";

type Pointer = { x: number; y: number };

function shapeRelief(
  geometry: PlaneGeometry,
  heroPortrait: { width: number; height: number },
) {
  const longest = Math.max(heroPortrait.width, heroPortrait.height);
  const positions = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < positions.count; i++) {
    const x = uv.getX(i) * 2 - 1,
      y = uv.getY(i) * 2 - 1;
    const z =
      0.14 * Math.exp(-((x / 0.33) ** 2 + ((y - 0.41) / 0.36) ** 2)) +
      0.085 * Math.exp(-((x / 0.71) ** 2 + ((y + 0.48) / 0.48) ** 2));
    const scale = 1 - z / 3.48;
    positions.setXYZ(
      i,
      (x * scale * heroPortrait.width) / longest,
      (y * scale * heroPortrait.height) / longest,
      z,
    );
  }
  positions.needsUpdate = true;
  geometry.computeBoundingSphere();
}

function Relief({
  src,
  pointer,
  onReady,
}: {
  src: string;
  pointer: RefObject<Pointer>;
  onReady: () => void;
}) {
  const texture = useTexture(src);
  const ref = useRef<Group>(null);
  const ready = useRef(false);

  useFrame(({ clock }, delta) => {
    const group = ref.current;
    if (!group) return;
    const t = clock.elapsedTime;
    group.rotation.y = MathUtils.damp(
      group.rotation.y,
      pointer.current.x * 0.13,
      5,
      delta,
    );
    group.rotation.x = MathUtils.damp(
      group.rotation.x,
      pointer.current.y * -0.09,
      5,
      delta,
    );
    group.scale.y = 1 + Math.sin(t * 1.65) * 0.005;
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <planeGeometry
          args={[2, 2, 48, 48]}
          onUpdate={(geometry) =>
            shapeRelief(geometry, texture.image as HTMLImageElement)
          }
        />
        <meshBasicMaterial
          map={texture}
          map-colorSpace={SRGBColorSpace}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function AvatarScene({
  src,
  visible,
  pointer,
  onReady,
  onUnavailable,
}: {
  src: string;
  visible: boolean;
  pointer: RefObject<Pointer>;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    element?.addEventListener("webglcontextlost", onUnavailable, true);
    return () =>
      element?.removeEventListener("webglcontextlost", onUnavailable, true);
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
        <Suspense fallback={null}>
          <Relief src={src} pointer={pointer} onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
