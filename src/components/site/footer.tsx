import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navigation, profile } from "@/data/profile";

export function SocialLinks() {
  return (
    <ul className="social-links">
      {profile.social.map(({ label, href }) => (
        <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15} aria-hidden="true" /></a></li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <p className="eyebrow">Have a project in mind?</p>
            <h2 data-reveal>Let’s make it <em>work.</em></h2>
            <a className="footer-email" href={"mailto:" + profile.email}>{profile.email}</a>
          </div>
          <Link className="button button-light" data-magnetic href="/contact">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="footer-nav">
          <nav aria-label="Footer">
            {navigation.filter(({ href }) => href !== "/").map(({ href, label }) => <Link key={href} href={href} prefetch={false}>{label}</Link>)}
          </nav>
          <SocialLinks />
        </div>
        <div className="footer-signature" data-footer-signature aria-hidden="true">
          <div className="footer-letter-row">
            {[...profile.displayName.toUpperCase()].map((letter, index) => (
              <span className="footer-letter-window" key={index}><span data-footer-letter>{letter}</span></span>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.displayName}</span>
          <div><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link></div>
          <a href="#top" className="back-top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
