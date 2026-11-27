import Link from "next/link";

const navigation = [
  ["Home", "/"],
  ["Menu", "/menu"],
  ["Order", "/order"],
  ["About", "/about"],
  ["FAQs", "/faqs"],
  ["Visit", "/visit"],
] as const;

const facebookUrl = "https://www.facebook.com/yakikaiunligrill2025";

export function FacebookLink({ children }: { children: React.ReactNode }) {
  return (
    <a className="button button-primary" href={facebookUrl} target="_blank" rel="noreferrer">
      {children}<span aria-hidden="true">↗</span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Yakikai Unli Grill home">
          <span className="logo-seal" aria-hidden="true">YK</span>
          <span>YAKIKAI <b>UNLI GRILL</b></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <FacebookLink>Message us</FacebookLink>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div><p className="eyebrow eyebrow-light">YAKIKAI UNLI GRILL</p><h2>Grill. Refill. Repeat.</h2></div>
        <div className="footer-links"><Link href="/menu">Menu</Link><Link href="/faqs">FAQs</Link><Link href="/visit">Find us</Link></div>
        <FacebookLink>Message on Facebook</FacebookLink>
      </div>
      <div className="footer-bottom"><span>122 Scout Dr. Lazcano St., Barangay Sacred Heart, Quezon City</span><span>Open daily · 12 noon–12 midnight</span></div>
    </footer>
  );
}
