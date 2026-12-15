import { profile } from "@/data/profile";

// Mark only the first direct home visit before the first paint. With scripts
// disabled, blocked storage or reduced motion, the cover stays hidden.
const enableIntro = `try {
  if (location.pathname === "/" && !location.hash &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !sessionStorage.getItem("shivam-intro")) {
    sessionStorage.setItem("shivam-intro","1");
    document.currentScript.parentElement.setAttribute("data-first", "");
  }
} catch {}`;

export function HomeIntro() {
  return (
    <div className="site-intro" aria-hidden="true" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: enableIntro }} />
      <div className="intro-top">
        <span className="intro-phase" />
        <span className="intro-number" />
      </div>
      <div>
        <div className="intro-signature">
          {[...profile.displayName].map((letter, i) => (
            <span key={i} style={{ animationDelay: i * 50 + "ms" }}>{letter}</span>
          ))}
        </div>
        <div className="intro-meter" />
      </div>
    </div>
  );
}
