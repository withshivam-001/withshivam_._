"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...values: unknown[]) => void;
  }
}

function report(metric: { name: string; value: number }) {
  if (!location.pathname.startsWith("/admin") && ["CLS", "LCP", "INP"].includes(metric.name)) {
    window.gtag?.("event", "web_vital", { metric_name: metric.name, metric_value: metric.value });
  }
}

function Metrics() {
  useReportWebVitals(report);
  useEffect(() => {
    const track = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[download]") : null;
      if (link) window.gtag?.("event", "guide_download");
    };
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, []);
  return null;
}

export function Analytics() {
  const path = usePathname();
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id || !/^G-[A-Z0-9]+$/.test(id) || path.startsWith("/admin")) return null;
  return (
    <>
      <Script id="withshivam-measurement" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        if (!window.gtag) {
          window.gtag = function(){ window.dataLayer.push(arguments); };
          window.gtag("js", new Date());
          window.gtag("config", "${id}");
        }
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Metrics />
    </>
  );
}
