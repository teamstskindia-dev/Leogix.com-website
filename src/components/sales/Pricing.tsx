import { SALES_CONTACT_URL } from "@/lib/sales/site";

/** Per-minute calling rates: the launch rate, for the first 6 months, and the regular one after it. */
const RATES = [
  { name: "AI calling", text: "Leo makes and answers the calls.", now: "₹3.50", regular: "₹7", point: "Inbound and outbound calls" },
  { name: "Manual calling", text: "Your team calls from the platform.", now: "₹1", regular: "₹2", point: "Call analysis, free" },
];

/** Pricing: the launch offer (platform free for 1 year), the two calling rates and what every call includes. */
export default function Pricing() {
  return (
    <section className="price" id="pricing" aria-label="Pricing">
      <div className="hd">
        <span className="eb">Pricing</span>
        <h2>Free platform.<br /><span>Great calls.</span></h2>
        <p className="pp">Leogix Sales is free for 1 year with unlimited users. You pay only for the minutes you call.</p>
      </div>
      <div className="plans">
        <article className="plan pop offer">
          <div>
            <span className="bd">Launch offer</span>
            <div className="pr2"><b>₹0</b><small>for 1 year</small></div>
            <p className="ds">Platform subscription, free for 1 year. Calling is charged separately, per minute.</p>
            <a className="cta2" href={SALES_CONTACT_URL}>Book a demo</a>
          </div>
          <ul>
            <li>Unlimited users</li>
            <li>Full-time assistance from our team, free for 1 year</li>
            <li>Onboarding fee waived</li>
          </ul>
        </article>
        {RATES.map((r) => (
          <article className="plan" key={r.name}>
            <div className="nm">{r.name} <span className="off">50% off</span></div>
            <p className="ds">{r.text}</p>
            <div className="pr2">
              <b>{r.now}</b>
              <small>/ min</small>
              <s><span className="vh">Regular rate </span>{r.regular}</s>
            </div>
            <ul><li>{r.point}</li></ul>
          </article>
        ))}
      </div>
      <div className="after">
        <div>
          <h3>No manual work after a call</h3>
          <p>Included with both AI and manual calls.</p>
        </div>
        <ul>
          <li><b>AI analytics</b>on every call</li>
          <li><b>Call summary</b>written for you</li>
          <li><b>Lead status</b>updates itself</li>
        </ul>
        <p className="fr">Call recording, telephony and transcription: <b>free</b></p>
      </div>
      <p className="smp">Launch rates and free add-ons apply for the first 6 months; regular rates (₹7 and ₹2 per minute) apply after.</p>
    </section>
  );
}
