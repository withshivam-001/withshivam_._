"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Box } from "lucide-react";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const AvatarScene = dynamic(() => import("./avatar-scene"), { ssr: false });

class AvatarBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Avatar({ src }: { src: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [eligible, setEligible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setLoaded(true), []);
  const onUnavailable = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerFine = window.matchMedia("(pointer: fine)");
    const update = () => {
      const memory = (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory;
      setEligible(
        !motion.matches &&
          pointerFine.matches &&
          (memory == null || memory >= 4) &&
          typeof WebGL2RenderingContext !== "undefined",
      );
    };
    const element = stage.current;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting && !document.hidden),
    );
    const visibility = () => {
      if (document.hidden) setVisible(false);
      else if (element) {
        const rect = element.getBoundingClientRect();
        setVisible(rect.bottom > 0 && rect.top < window.innerHeight);
      }
    };

    update();
    if (element) observer.observe(element);
    motion.addEventListener("change", update);
    pointerFine.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      pointerFine.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    const element = stage.current;
    const hero = element?.closest(".hero-inner");
    if (!element || !hero || !eligible || !visible) return;
    const move = (event: Event) => {
      const { clientX, clientY, pointerType } = event as PointerEvent;
      if (pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      pointer.current = {
        x: ((clientX - rect.x) / rect.width - 0.5) * 2,
        y: ((clientY - rect.y) / rect.height - 0.5) * 2,
      };
      element.style.setProperty("--portrait-x", pointer.current.x * 8 + "px");
      element.style.setProperty("--portrait-y", pointer.current.y * 5 + "px");
    };
    const reset = () => {
      pointer.current = { x: 0, y: 0 };
      element.style.removeProperty("--portrait-x");
      element.style.removeProperty("--portrait-y");
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [eligible, visible]);

  const show3D = eligible && enabled && !failed;
  return (
    <>
      <div
        className="avatar-stage"
        ref={stage}
        data-model-ready={show3D && loaded}
      >
        <div className="portrait-grid" aria-hidden="true" />
        <div className="avatar-art">
          <Image
            unoptimized
            src={src}
            alt="Portrait of Shivam"
            fill
            sizes="(max-width: 640px) 122vw, (max-width: 896px) 624px, (max-width: 1450px) 72vw, 1056px"
            loading="eager"
            fetchPriority="high"
          />
          {show3D && (
            <AvatarBoundary onError={onUnavailable}>
              <AvatarScene
                src={src}
                visible={visible}
                pointer={pointer}
                onReady={onReady}
                onUnavailable={onUnavailable}
              />
            </AvatarBoundary>
          )}
        </div>
      </div>
      {eligible && !failed && (
        <button
          className="avatar-control"
          type="button"
          aria-pressed={show3D}
          onClick={() => {
            setLoaded(false);
            setEnabled(!enabled);
          }}
        >
          <Box size={15} aria-hidden="true" />{" "}
          {show3D && !loaded ? "Loading 3D…" : "3D portrait"}
        </button>
      )}
    </>
  );
}
