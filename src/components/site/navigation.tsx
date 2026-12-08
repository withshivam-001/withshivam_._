"use client";

import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/profile";

export function Navigation({ status, label }: { status: string; label: string }) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const menu = dialog.current;
    if (!menu?.open) return;
    menu.close();
  }, [pathname]);

  useEffect(() => {
    const element = header.current;
    if (pathname !== "/" || !element) return;
    const synchronize = () => element.toggleAttribute("data-hero-scrolled", window.scrollY > 24);
    synchronize();
    window.addEventListener("scroll", synchronize, { passive: true });
    return () => {
      window.removeEventListener("scroll", synchronize);
      element.removeAttribute("data-hero-scrolled");
    };
  }, [pathname]);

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

  const active = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="site-header" ref={header} data-hero-home={pathname === "/" ? "" : undefined}>
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label="sv. withshivam. home" prefetch={false}>
          <span className="brand-mark" aria-hidden="true">sv.</span> withshivam<span className="wordmark-dot">.</span>
        </Link>
        <div className="header-navigation">
          <nav className="desktop-nav" aria-label="Primary">
            {navigation.filter((item) => item.primary).map(({ href, label }) => (
              <Link key={href} href={href} prefetch={false} aria-current={active(href) ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <span className="status header-status" data-status={status}>{label}</span>
            <button type="button" className="menu-toggle" {...{ commandFor: "site-menu", command: "show-modal" }} onClick={openMenu} ref={trigger} aria-label="Menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="site-menu">
              <span className="menu-trigger-label">Menu</span><i className="menu-glyph" aria-hidden="true" />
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
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }}
      >
        <div className="shell menu-inner">
          <div className="menu-top">
            <span className="wordmark"><span className="brand-mark" aria-hidden="true">sv.</span> withshivam.</span>
            <form method="dialog"><button className="menu-toggle" type="submit" ref={closeButton}>Close <i className="menu-glyph" aria-hidden="true" /></button></form>
          </div>
          <nav className="menu-links" aria-label="All pages">
            {navigation.map(({ href, label }, index) => (
              <div key={href} style={{ "--menu-delay": (55 + index * 28) + "ms" } as CSSProperties}>
                <Link href={href} prefetch={false} onClick={closeMenu} aria-current={active(href) ? "page" : undefined}>{label}</Link>
              </div>
            ))}
          </nav>
          <span className="status" data-status={status}>{label}</span>
        </div>
      </dialog>
    </header>
  );
}
