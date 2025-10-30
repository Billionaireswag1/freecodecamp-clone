import "./Welcome.css";

export default function Welcome() {
  return (
    <section className="welcome-section">
      <h1 className="welcome-title">Welcome to freeCodeCamp.org</h1>

      <div className="welcome-quote-block">
        <p className="welcome-quote">"By seeking and blundering we learn."</p>
        <p className="welcome-author">— Johann Wolfgang von Goethe</p>
      </div>
    </section>
  );
}
