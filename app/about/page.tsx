import Image from "next/image";
import { FacebookLink } from "../../components/site";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-hero about-hero"><p className="eyebrow">YAKIKAI UNLI GRILL</p><h1>Grill.<br /><em>Refill.</em><br />Repeat.</h1><p>Unlimited Korean–Japanese fusion, made for sharing around the table.</p><FacebookLink>Plan a visit</FacebookLink></section>
      <section className="about-photo-band"><Image src="/images/restaurant-mural.jpg" alt="The Grill Refill Repeat mural inside Yakikai Unli Grill" fill sizes="100vw" /></section>
      <section className="about-copy"><div><p className="eyebrow">AT THE TABLE</p><h2>Your grill.<br /><em>Your pace.</em></h2></div><div><p>Yakikai brings Korean and Japanese flavours together in an unlimited grill experience. Choose the set that suits your table, then explore the menu of meats, seafood, and more.</p><p>Find us at 122 Scout Dr. Lazcano St., Barangay Sacred Heart, Quezon City.</p></div></section>
    </div>
  );
}
