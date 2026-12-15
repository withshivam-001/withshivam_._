"use client";

import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/profile";

import { ArrowRight, ChevronDown } from "lucide-react";

export function Navigation({
  status,
  offers,
  email,
  label,
}: {
  offers: { id: string; title: string }[];
  status: string;
  email: string;
  label: string;
}) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const previousPath = useRef(pathname);
  const servicesMenu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const menu = dialog.current;
    if (!menu?.open) return;
    menu.close();
  }, [pathname]);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const synchronize = () => {
      const scrolled = pathname === "/works" || window.scrollY > 24;
      if (pathname === "/works") element.toggleAttribute("data-work-top", window.scrollY <= 24);
      element.toggleAttribute("data-hero-scrolled", scrolled);
      if (!scrolled && servicesMenu.current) servicesMenu.current.open = false;
    };
    const dismiss = (event: PointerEvent | FocusEvent) => {
      const menu = servicesMenu.current;
      if (menu && event.target instanceof Node && !menu.contains(event.target))
        menu.open = false;
    };
    synchronize();
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("scroll", synchronize, { passive: true });
    return () => {
      window.removeEventListener("scroll", synchronize);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      element.removeAttribute("data-hero-scrolled");
      element.removeAttribute("data-work-top");
    };
  }, [pathname]);

  function returnHome(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/" || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeMenu();
    if (location.hash || location.search) history.replaceState(history.state, "", "/");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.scrollY > 1) {
      window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
      return;
    }
    if (reduced) return;
    // Revisit the opening without fetching another copy of the current page.
    document.querySelector(".hero-inner")?.getAnimations({ subtree: true }).forEach(animation => {
      if (animation instanceof CSSAnimation && animation.animationName.startsWith("home-enter-")) {
        animation.currentTime = 0;
        animation.play();
      }
    });
  }

  function openMenu(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    const menu = dialog.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setOpen(true);
    closeButton.current?.focus({ preventScroll: true });
  }

  function closeMenu() {
    dialog.current?.close();
  }

  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className="site-header"
      ref={header}
      data-hero-scrolled={pathname === "/works" ? "" : undefined}
      data-hero-home={pathname === "/" ? "" : undefined}
    >
      <div className="shell header-inner">
        <Link
          className="wordmark"
          href="/"
          aria-label="Shivam home"
          onClick={returnHome}
          prefetch={false}
        >
          <span className="brand-mark" aria-hidden="true">
            sv.
          </span>
          <span className="brand-full">
            withshivam<span className="wordmark-dot">.</span>
          </span>
          <span className="brand-short">Shivam.</span>
        </Link>
        {pathname === "/works" && (
          <div className="work-availability">
            <span className="status" data-status={status}>{label}</span>
            <a href={"mailto:" + email}>{email}</a>
          </div>
        )}
        <div className="header-navigation">
          <nav className="scroll-nav" aria-label="Page navigation">
            <Link
              href="/works"
              aria-current={active("/works") ? "page" : undefined}
            >
              Work
            </Link>
            <details
              ref={servicesMenu}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.currentTarget.open = false;
                  event.currentTarget.querySelector("summary")?.focus();
                }
              }}
            >
              <summary aria-current={active("/services") ? "page" : undefined}>
                Services <ChevronDown size={14} aria-hidden />
              </summary>
              <div
                onClick={() => {
                  if (servicesMenu.current) servicesMenu.current.open = false;
                }}
              >
                <Link href="/services">All services</Link>
                {offers.map((o) => (
                  <Link key={o.id} href={"/services#" + o.id}>
                    {o.title}
                  </Link>
                ))}
              </div>
            </details>
            <Link
              href="/about"
              aria-current={active("/about") ? "page" : undefined}
            >
              About
            </Link>
            <Link
              href="/contact"
              aria-current={active("/contact") ? "page" : undefined}
            >
              Contact
            </Link>
          </nav>
          <Link className="scroll-project" href="/contact">
            Start a project{" "}
            <span>
              <ArrowRight size={17} aria-hidden />
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary">
            {navigation
              .filter((item) => item.primary)
              .map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  aria-current={active(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
          </nav>
          <div className="header-actions">
            <span className="status header-status" data-status={status}>
              {label}
            </span>
            <button
              type="button"
              className="menu-toggle"
              {...{ commandFor: "site-menu", command: "show-modal" }}
              onClick={openMenu}
              ref={trigger}
              aria-label="Menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <span className="menu-trigger-label">Menu</span>
              <i className="menu-glyph" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        id="site-menu"
        className="site-menu"
        aria-label="Site menu"
        data-lenis-prevent
        onToggle={() => setOpen(dialog.current?.open ?? false)}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="shell menu-inner">
          <div className="menu-top">
            <Link className="wordmark" href="/" onClick={returnHome} aria-label="Shivam home">
              <span className="brand-mark" aria-hidden="true">
                sv.
              </span>{" "}
              withshivam.
            </Link>
            <form method="dialog">
              <button className="menu-toggle" type="submit" ref={closeButton}>
                Close <i className="menu-glyph" aria-hidden="true" />
              </button>
            </form>
          </div>
          <nav className="menu-links" aria-label="All pages">
            {navigation.map(({ href, label }, index) => (
              <div
                key={href}
                style={
                  { "--menu-delay": 55 + index * 28 + "ms" } as CSSProperties
                }
              >
                <Link
                  href={href}
                  prefetch={false}
                  onClick={closeMenu}
                  aria-current={active(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              </div>
            ))}
          </nav>
          <span className="status" data-status={status}>
            {label}
          </span>
        </div>
      </dialog>
    </header>
  );
}
