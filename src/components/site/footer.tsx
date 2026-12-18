import { getPortfolio, socialLinks } from "@/lib/portfolio-content";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { availability, profile } from "@/data/profile";

export async function SocialLinks() {
  const {site} = await getPortfolio();
  return (
    <ul className="social-links">
      {socialLinks(site).map(({ label, href }) => (
        <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15} aria-hidden="true" /></a></li>
      ))}
    </ul>
  );
}




export async function Footer() {
  const {site,panels}=await getPortfolio();
const serviceLinks=panels.services.map(s=>[s.title,s.slug]);
  const {footerEmail}=site;
  return (
    <footer className="portfolio-footer">
      <div className="shell" data-footer-content>
        <div className="footer-columns">
          <div className="footer-invitation">
            <Link className="site-logo" href="/" aria-label="Withshivam home" />
            <p>Have a project in mind?</p>
            <a className="footer-address" aria-label={"Email Shivam at " + footerEmail} href={`mailto:${footerEmail}`}>
              <span>{footerEmail}</span>
              <i aria-hidden="true"><ArrowRight/><ArrowRight/></i>
            </a>
            <div className="footer-availability"><i aria-hidden="true"/>{availability().label} · <Link href="/contact">Start a project ↗</Link></div>
          </div>
          <nav className="footer-directory" aria-label="Footer">
            <div><h2>Explore</h2>
              <Link href="/works">Work</Link><Link href="/services">Services</Link><Link href="/blog">Journal</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
            </div>
            <div><h2>Services</h2>{serviceLinks.map(([label,id]) => <Link key={id} href={`/services/${id}`}>{label}</Link>)}</div>
            <div><h2>Follow</h2>{socialLinks(site).map(({label,href}) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>)}</div>
          </nav>
        </div>
        <div className="footer-wordmark" data-footer-signature aria-hidden="true">
          {[...profile.displayName].map((letter,index) => (
            <span className="footer-letter-window" key={index}><span data-footer-letter>{letter}</span></span>
          ))}
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} {profile.displayName}. Web design and development.</span>
          <nav aria-label="Legal"><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><a href="#top">Back to top <ArrowUp size={14} aria-hidden/></a></nav>
        </div>
      </div>
    </footer>
  );
}
