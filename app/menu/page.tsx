import Image from "next/image";
import Link from "next/link";

const baseItems = ["Plain beef", "Spicy beef", "Sweet beef", "Chicken teriyaki", "Spicy chicken", "Plain samgyupsal", "Spicy samgyupsal", "Sweet samgyupsal", "Fresh shrimp", "Steak", "Tempura", "Garlic scallops", "Soup of the day"];
const crownItems = ["Salmon sashimi", "Beef wagyu cubes", "Spicy seafood", "Buldak nakji (spicy octopus)"];
const cajunItems = ["Cajun seafood mix", "Steamed crabs", "Cheesy galbi (ribs)"];
const sets = [
  { name: "Noble", price: "₱699", regular: "₱799", extra: [], badge: "THE CLASSICS" },
  { name: "Crown", price: "₱799", regular: "₱899", extra: crownItems, badge: "A LITTLE MORE" },
  { name: "Kai’s Cajun", price: "₱899", regular: "₱999", extra: [...crownItems, ...cajunItems], badge: "THE SEAFOOD FEAST" },
];

export default function MenuPage() {
  return (
    <div className="page-shell">
      <section className="page-hero menu-hero"><p className="eyebrow">GOOD THINGS, ON REPEAT</p><h1>Choose your<br /><em>kind of feast.</em></h1><p>All listed items are unlimited. Drinks and desserts are not included.</p></section>
      <div className="menu-photo"><Image src="/images/octopus.jpg" alt="Buldak nakji served at Yakikai" fill sizes="(max-width: 800px) 100vw, 90vw" /></div>
      <div className="menu-cards">{sets.map((set) => <article className="menu-card" key={set.name}>
        <div className="menu-card-heading"><div><span className="tier-kicker">{set.badge}</span><h2>{set.name}</h2></div><div className="menu-price"><strong>{set.price}</strong><span>weekday promo</span><small>Regular {set.regular}</small></div></div>
        <ul className="item-list">{[...baseItems, ...set.extra].map((item) => <li key={item}><span>{item}</span><span className="check-mark" aria-hidden="true">+</span></li>)}</ul>
      </article>)}</div>
      <section className="menu-notes"><div><p className="eyebrow eyebrow-light">A FEW TABLE NOTES</p><h2>Just ask your server.</h2><p>We start your table with our bestsellers. Want something else? Just ask. Strictly no takeout. Violators will be charged a penalty of ₱599.</p></div><div className="menu-note-side"><span>SOLO DINERS</span><strong>Regular price</strong><p>Promos do not apply to solo diners.</p><span>SENIOR / PWD</span><strong>Discounted rates</strong><p>Discounts are based on regular prices. Please present a valid ID.</p></div></section>
      <div className="center-cta"><p>Questions about the menu?</p><Link href="/faqs" className="text-link">Visit our FAQs <span aria-hidden="true">↗</span></Link></div>
    </div>
  );
}
