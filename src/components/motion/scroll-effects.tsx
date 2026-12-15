"use client";

import { useEffect } from "react";
import { SiteCursor } from "./site-cursor";
import { usePathname } from "next/navigation";

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/admin") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    let revision = 0;

    async function start() {
      const current = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (preference.matches) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("lenis"),
      ]);
      if (cancelled || current !== revision || preference.matches) return;
      gsap.registerPlugin(ScrollTrigger);

      const fine = finePointer.matches;
      const lenis = fine ? new Lenis({ anchors: false, smoothWheel: true, syncTouch: false }) : undefined;
      const tick = (time: number) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-about-principle]").forEach((row) => {
          gsap.fromTo(row.querySelectorAll("[data-about-word]"), { opacity: 0.32 }, {
            opacity: 1, stagger: 0.16, ease: "none",
            scrollTrigger: { trigger: row, start: "top 84%", end: "center 56%", scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;
          gsap.from(element, {
            y: 26, opacity: 0, duration: 0.62, delay: Number(element.dataset.revealDelay ?? 0), ease: "power3.out", immediateRender: false,
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight) return;
          gsap.from(element, {
            clipPath: "inset(11% 0% 11% 0%)", duration: 0.85, ease: "power3.out", immediateRender: false,
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          });
        });
        if (fine) {
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
            gsap.to(element, {
              yPercent: 5, ease: "none", immediateRender: false,
              scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            });
          });
        }

        const process = document.querySelector<HTMLElement>("[data-process]");
        const progress = process?.querySelector<HTMLElement>("[data-process-progress]");
        if (process && progress) {
          gsap.fromTo(progress, { scaleY: 0 }, {
            scaleY: 1, ease: "none", immediateRender: false,
            scrollTrigger: { trigger: process, start: "top 80%", end: "bottom 60%", scrub: true },
          });
        }

        const track = document.querySelector<HTMLElement>("[data-timeline]");
        const fill = track?.querySelector<HTMLElement>("[data-timeline-fill]");
        if (track && fill) {
          // Use the same viewport crossing for the line and each dot, even when text wraps.
          const crossing = "68%";
          gsap.fromTo(fill, { scaleY: 0 }, {
            scaleY: 1, ease: "none",
            scrollTrigger: {
              trigger: fill.parentElement,
              start: "top " + crossing,
              end: "bottom " + crossing,
              scrub: true,
            },
          });
          track.querySelectorAll<HTMLElement>("[data-timeline-dot]").forEach((dot) => {
            const accent = getComputedStyle(dot).getPropertyValue("--accent").trim();
            gsap.timeline({
              scrollTrigger: {
                trigger: dot,
                start: "center " + crossing,
                toggleActions: "play none none reverse",
              },
            })
              .fromTo(dot, { scale: 0.75, backgroundColor: "var(--line)" },
                { scale: 1.35, backgroundColor: accent, duration: 0.18, ease: "power2.out" })
              .to(dot, { scale: 1, duration: 0.32, ease: "back.out(2)" })
              .fromTo(dot, { boxShadow: "0 0 0 0 " + accent + "66" },
                { boxShadow: "0 0 0 14px " + accent + "00", duration: 0.6, ease: "power2.out" }, 0);
          });
        }

        const signature = document.querySelector<HTMLElement>("[data-footer-signature]");
        if (signature) {
          const content = signature.closest<HTMLElement>("[data-footer-content]");
          if (content) gsap.fromTo(content, { yPercent: -28 }, {
            yPercent: 0, ease: "none",
            scrollTrigger: { trigger: content.parentElement, start: "top bottom", end: "bottom bottom", scrub: true },
          });
          gsap.fromTo(signature.querySelectorAll("[data-footer-letter]"), { yPercent: 108 }, {
            yPercent: 0, duration: 1.3, stagger: 0.07, ease: "expo.out",
            scrollTrigger: { trigger: signature, start: "top 95%", toggleActions: "play none none reverse" },
          });
        }
      });

      const magnetic = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]")) : [];
      const footer = document.querySelector<HTMLElement>(".portfolio-footer");
      const topLink = footer?.querySelector<HTMLAnchorElement>('a[href="#top"]');
      const returnToTop = (event: MouseEvent) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        document.querySelector<HTMLElement>(".skip-link")?.focus({ preventScroll: true });
      };
      topLink?.addEventListener("click", returnToTop);
      const word = footer?.querySelector<HTMLElement>("[data-footer-signature]");
      const letters = Array.from(word?.querySelectorAll<HTMLElement>("[data-footer-letter]") ?? []);
      const resetLetters = () => letters.forEach(letter => letter.style.removeProperty("--letter-weight"));
      const weightLetters = (event: PointerEvent) => {
        if (!word || !letters.length || event.pointerType !== "mouse") return;
        const bounds = word.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        letters.forEach((letter, index) => {
          const distance = x - (index + 0.5) / letters.length;
          letter.style.setProperty("--letter-weight", String(Math.round(400 + 400 * Math.exp(-distance * distance / 0.05))));
        });
      };
      if (fine) {
        footer?.addEventListener("pointermove", weightLetters);
        footer?.addEventListener("pointerleave", resetLetters);
      }
      const magnets = magnetic.map((button) => {
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const rect = button.getBoundingClientRect();
          button.style.setProperty("--magnet-x", (event.clientX - rect.left - rect.width / 2) * 0.12 + "px");
          button.style.setProperty("--magnet-y", (event.clientY - rect.top - rect.height / 2) * 0.17 + "px");
        };
        const reset = () => {
          button.style.removeProperty("--magnet-x");
          button.style.removeProperty("--magnet-y");
        };
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", reset);
        return () => {
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", reset);
          reset();
        };
      });
      cleanup = () => {
        topLink?.removeEventListener("click", returnToTop);
        footer?.removeEventListener("pointermove", weightLetters);
        footer?.removeEventListener("pointerleave", resetLetters);
        resetLetters();
        context.revert();
        gsap.ticker.remove(tick);
        lenis?.destroy();
        magnets.forEach((dispose) => dispose());
      };
    }

    let timer: number | undefined;
    let started = false;
    const events = ["scroll", "wheel", "touchstart", "keydown"] as const;
    const clearStarters = () => events.forEach((name) => window.removeEventListener(name, schedule));
    const schedule = () => {
      started = true;
      clearStarters();
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void start(), 80);
    };
    events.forEach((name) => window.addEventListener(name, schedule, { passive: true, once: true }));
    if (window.scrollY > window.innerHeight / 2) schedule();
    const onChange = () => {
      if (started) schedule();
    };
    preference.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      clearStarters();
      preference.removeEventListener("change", onChange);
      cleanup?.();
    };
  }, [pathname]);

  return <SiteCursor />;
}
