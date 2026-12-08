import './App.css';

const bookingUrl = 'https://calendly.com/jayadeepika-n/coaching-business-discovery-call?month=2026-12';

function App() {
  return (
    <main className="landing-page">
      <div className="ambient-glow" aria-hidden="true" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="brand-mark" aria-label="Jayadeepika">
          <span>J</span><span className="brand-spark" aria-hidden="true">✦</span>
        </div>

        <p className="eyebrow">FOR COACHES ALREADY DOING 5 LAKHS A MONTH</p>

        <h1 id="hero-title">
          Make <span className="highlight">5 Lakhs A Month</span> Consistent, Then
          <br className="desktop-break" /> Take It To 10 Lakhs
        </h1>

        <p className="hero-description">
          We help you build your own content team so you never work more than 2
          <br className="desktop-break" /> hours a day on content, using our{' '}
          <span className="highlight">Stupid Simple System.</span>
        </p>

        <a className="booking-button" href={bookingUrl} target="_blank" rel="noopener noreferrer">
          BOOK A CALL WITH OUR TEAM
        </a>
      </section>
    </main>
  );
}

export default App;
