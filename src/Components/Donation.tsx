import "./Donation.css";

export default function Donation() {
  return (
    <section className="donation-card">
      <h2 className="donation-title">Progress towards donation goal</h2>

      <p className="donation-percent">52%</p>

      <div className="donation-bar" aria-hidden="true">
        <div className="donation-fill" style={{ width: "52%" }} />
      </div>

      <p className="donation-copy">
        Donate now to help our charity reach our goal of 20,000 monthly supporters.
      </p>

      <button className="donate-btn">Donate</button>
    </section>
  );
}
