"use client";

import { useEffect, useRef } from "react";

const links = "a,button,[role=slider]";
const native = "input,textarea,select,option,iframe,video,[contenteditable=true],:disabled";

export function SiteCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const cursor = ref.current;
    const root = document.documentElement;
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let targetX = x, targetY = y;
    let frame = 0, active = false, mouse = false;

    function hide() {
      active = false;
      root.removeAttribute("data-pointer");
      cursor.removeAttribute("data-active");
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function leave() {
      mouse = false;
      hide();
    }
    function draw() {
      // Match the reference's per-frame easing, stopping when the dot settles.
      const step = 0.28;
      x += (targetX - x) * step;
      y += (targetY - y) * step;
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > .1;
      if (!moving) { x = targetX; y = targetY; }
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      frame = moving ? requestAnimationFrame(draw) : 0;
    }
    function update(el: Element | null) {
      if (!mouse || !enabled.matches || !el || el.closest(native)) return hide();
      const label = el.closest<HTMLElement>("[data-cursor-area]")?.dataset.cursorArea;
      const mode = label ? "label" : el.closest(links) ? "link" : "dot";
      if (cursor.dataset.mode !== mode) cursor.dataset.mode = mode;
      const caption = cursor.firstElementChild;
      if (label && caption && caption.textContent !== label) caption.textContent = label;
      if (!active) {
        active = true;
        root.setAttribute("data-pointer", "");
        cursor.setAttribute("data-active", "");
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !enabled.matches) return leave();
      mouse = true;
      targetX = event.clientX;
      targetY = event.clientY;
      update(event.target instanceof Element ? event.target : null);
    };
    const refresh = () => {
      if (mouse) update(document.elementFromPoint(targetX, targetY));
    };
    const menu = document.getElementById("site-menu");
    // Keep the same cursor above the native modal's top layer.
    const layer = () => {
      if (typeof cursor.showPopover === "function") {
        if (cursor.matches(":popover-open")) cursor.hidePopover();
        if (enabled.matches && cursor.isConnected && !document.hidden) cursor.showPopover();
      }
      refresh();
    };
    const controller = new AbortController();
    const opts = { signal: controller.signal, passive: true };
    window.addEventListener("pointermove", move, opts);
    document.addEventListener("pointerover", refresh, opts);
    window.addEventListener("pointercancel", leave, opts);
    window.addEventListener("blur", leave, opts);
    window.addEventListener("keydown", leave, opts);
    document.addEventListener("pointerleave", leave, opts);
    document.addEventListener("visibilitychange", () => { leave(); layer(); }, opts);
    document.addEventListener("scroll", refresh, { ...opts, capture: true });
    menu?.addEventListener("toggle", layer, opts);
    enabled.addEventListener("change", layer, opts);
    layer();
    return () => {
      controller.abort();
      leave();
      if (typeof cursor.hidePopover === "function" && cursor.matches(":popover-open")) cursor.hidePopover();
    };
  }, []);

  return <div ref={ref} popover="manual" className="site-cursor" aria-hidden="true"><span /></div>;
}
