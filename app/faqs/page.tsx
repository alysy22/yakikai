const faqs = [
  ["What are your operating hours?", "We are open daily from 12 noon to 12 midnight. Last call for orders is 11 pm."],
  ["Do you accept credit card payment?", "We accept GCash/Maya and cash. Credit cards are not accepted."],
  ["Where are you located?", "122 Scout Dr. Lazcano St., Barangay Sacred Heart, Quezon City. Pin: Yaki Kai Buffet."],
  ["Do you have a time limit?", "Walk-ins: no time limit. Reservations: 2 hours and 30 minutes, with a 10-minute grace period. Extensions are ₱199 per person per hour."],
  ["Is everything really unlimited?", "Yes. All inclusions stated in the menu are unlimited. Drinks and desserts are not included."],
  ["Do you have a birthday promo?", "Yes. Birthday celebrants eat for free with the 5+1 promo. Message us for more details."],
  ["Do you have senior citizens and PWD discounts?", "Yes. Senior and PWD rates are based on the regular price. Please present a valid ID."],
  ["Do you have a kids’ rate?", "Yes. Children aged 4 years old and below are free. Ages 5–8 are ₱199, and ages 9–12 are ₱299. Please bring a valid ID with birthdate."],
  ["Do you have a private room?", "Yes. Our small private room can accommodate 16–18 people. For bigger groups, we can allocate an area for you."],
  ["Are holiday rates different?", "Holiday rates follow our regular prices."],
  ["Can I reserve?", "Yes. We accept reservations for groups of 6 and above. For groups under 6, you may walk in anytime."],
  ["How can I reserve?", "Please message our Facebook page with your name, contact number, number of guests, date, and time."],
  ["Are you pet-friendly?", "Yes. Pets are welcome in our alfresco area."],
];

export default function FAQsPage() {
  return <div className="page-shell faq-page"><section className="page-hero"><p className="eyebrow">GOOD TO KNOW</p><h1>Quick answers.<br /><em>Happy planning.</em></h1><p>Everything you need before you head to the grill.</p></section><section className="faq-list">{faqs.map(([question, answer], index) => <details key={question} className="faq-item"><summary><span className="faq-index">{String(index + 1).padStart(2, "0")}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</section></div>;
}
