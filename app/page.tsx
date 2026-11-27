import Image from "next/image";
import Link from "next/link";
import { FacebookLink } from "../components/site";

const tiers = [
  { name: "Noble", promo: "₱699", regular: "₱799", note: "Weekday promo" },
  { name: "Crown", promo: "₱799", regular: "₱899", note: "Weekday promo" },
  { name: "Kai’s Cajun", promo: "₱899", regular: "₱999", note: "Weekday promo" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">UNLIMITED KOREAN × JAPANESE FUSION</p>
          <h1>Good food.<br /><span>Good company.</span><br />No empty plates.</h1>
          <p className="hero-description">Your table, your grill, your next favourite bite. Find your set and plan your visit to Yakikai.</p>
          <div className="button-row"><Link className="button button-primary" href="/menu">Explore the menu <span aria-hidden="true">→</span></Link><Link className="button button-outline" href="/visit">Plan your visit</Link></div>
          <div className="hero-stamp"><span>GRILL</span><b>REFILL</b><span>REPEAT</span></div>
        </div>
        <div className="hero-photo-wrap">
          <Image className="hero-photo" src="/images/grill-table.jpg" alt="A selection of meat and seafood ready for the tabletop grill" fill priority sizes="(max-width: 800px) 100vw, 56vw" />
          <div className="photo-tag"><span>YOUR TABLE</span><b>is ready</b></div>
          <span className="photo-dot" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="ticker" aria-label="Grill, refill, repeat"><span>GRILL</span><i>✳</i><span>REFILL</span><i>✳</i><span>REPEAT</span><i>✳</i><span>GRILL</span></section>

      <section className="section tier-section">
        <div className="section-heading">
          <div><p className="eyebrow">PICK YOUR FEAST</p><h2>Three ways to<br /><em>make it a meal.</em></h2></div>
          <p>Choose your unlimited set. The full list of inclusions is waiting on the menu page.</p>
        </div>
        <div className="tier-grid">
          {tiers.map((tier, index) => <article className={`tier-card tier-card-${index + 1}`} key={tier.name}>
            <span className="tier-number">0{index + 1}</span><h3>{tier.name}</h3><p className="tier-note">{tier.note}</p>
            <div className="price-line"><strong>{tier.promo}</strong><span>promo</span></div><p className="regular-price">Regular price {tier.regular}</p>
            <Link href="/menu" className="text-link">See what’s included <span aria-hidden="true">↗</span></Link>
          </article>)}
        </div>
        <p className="fine-print">Weekday promo prices shown. Please check with the restaurant for current availability.</p>
      </section>

      <section className="feature-band">
        <div className="feature-photo"><Image src="/images/fresh-grill.jpg" alt="A tabletop grill at Yakikai" fill sizes="(max-width: 800px) 100vw, 45vw" /></div>
        <div className="feature-copy"><p className="eyebrow eyebrow-light">MAKE YOUR VISIT YOURS</p><h2>Bring your people.<br /><em>Bring your appetite.</em></h2><p>Walk in with your crew or send a message to ask about reservations. We’ll see you at the grill.</p><FacebookLink>Ask us on Facebook</FacebookLink></div>
      </section>

      <section className="visit-strip"><div><p className="eyebrow">COME ON OVER</p><h2>Find us in Quezon City.</h2><p>122 Scout Dr. Lazcano St., Barangay Sacred Heart, Quezon City</p></div><div className="visit-hours"><span>OPEN DAILY</span><strong>12 NN — 12 MN</strong><small>Last call for orders at 11 pm</small></div><Link className="button button-dark" href="/visit">Location & details <span aria-hidden="true">→</span></Link></section>
    </>
  );
}
