"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

// Resolve the snapshot after Next streams in the new page and restores scroll,
// including on Back/Forward.
export function RouteMotion() {
  const path = usePathname();
  const router = useRouter();
  const current = useRef(path);
  const pending = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const intro = document.querySelector(".site-intro");
    const dismiss = () => intro?.removeAttribute("data-first");
    const introTimer = window.setTimeout(dismiss, 3800);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let transition: ViewTransition | undefined;

    function begin(url: URL, navigate: () => void) {
      if (url.origin !== location.origin || url.pathname === current.current ||
          media.matches || !document.startViewTransition) return false;

      dismiss();
      pending.current?.();
      transition?.skipTransition();
      let finish: () => void;
      const ready = new Promise<void>(resolve => { finish = resolve; });
      const complete = () => {
        clearTimeout(timer);
        if (pending.current === complete) pending.current = null;
        finish();
      };
      const timer = window.setTimeout(complete, 1800);
      pending.current = complete;
      // Even a cached destination must wait for the outgoing frame.
      transition = document.startViewTransition(() => {
        navigate();
        return ready;
      });
      transition.finished.then(complete, complete);
      return true;
    }
    const click = (event: MouseEvent) => {
      if (event.button !== 0 || event.defaultPrevented || event.altKey || event.ctrlKey ||
          event.metaKey || event.shiftKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="/"]');
      if (!link || link.target || link.hasAttribute("download") || link.pathname.endsWith(".pdf")) return;
      const url = new URL(link.href);
      if (begin(url, () => router.push(url.pathname + url.search + url.hash))) {
        event.preventDefault();
      }
    };
    const historyNavigation = (event: PopStateEvent) => {
      if (!event.isTrusted || !event.state) return;
      const destination = location.href;
      // Next restores cached routes synchronously on popstate. Pass the
      // original history entry on once the browser has captured the old view.
      if (begin(new URL(destination), () => {
        if (location.href === destination) {
          window.dispatchEvent(new PopStateEvent("popstate", { state: event.state }));
        }
      })) event.stopImmediatePropagation();
    };
    document.addEventListener("click", click, true);
    window.addEventListener("popstate", historyNavigation, true);
    return () => {
      clearTimeout(introTimer);
      document.removeEventListener("click", click, true);
      window.removeEventListener("popstate", historyNavigation, true);
      pending.current?.();
      transition?.skipTransition();
    };
  }, [router]);

  useLayoutEffect(() => {
    if (current.current === path) return;
    current.current = path;
    const main = document.getElementById("main-content");
    const complete = pending.current;
    if (!main) return complete?.();
    const ready = () => {
      if (main.querySelector(".route-loading")) return false;
      if (complete) complete();
      else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        main.animate(
          [{ translate: "0 100vh", clipPath: "inset(0 round 36px 36px 0 0)" },
           { translate: "0 0", clipPath: "inset(0)" }],
          { duration: 900, easing: "cubic-bezier(.7,0,.2,1)" }
        );
      }
      return true;
    };
    if (ready()) return;
    const observer = new MutationObserver(() => { if (ready()) observer.disconnect(); });
    observer.observe(main, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [path]);

  return null;
}
