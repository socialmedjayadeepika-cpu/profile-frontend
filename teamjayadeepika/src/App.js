import './App.css';

const bookingUrl = 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call';

function App() {
  return (
    <div className="landing-page">
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">J.</span>
          <span>Team Jayadeepika</span>
        </div>
        <span className="header-note">Coaching business growth</span>
      </header>

      <main className="hero">
        <section className="hero-copy" aria-labelledby="hero-title">
          <p className="eyebrow"><span aria-hidden="true" /> FOR COACHES ALREADY DOING 5 LAKHS A MONTH</p>
          <h1 id="hero-title">Make <em>5 Lakhs A Month</em> consistent, then take it to 10 lakhs.</h1>
          <p className="hero-description">
            We help you build your own content team so you never work more than 2 hours a day on content, using our <strong>Stupid Simple System.</strong>
          </p>
          <a className="booking-button" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            BOOK A CALL WITH OUR TEAM <span aria-hidden="true">↗</span>
          </a>
          <p className="call-note">Coaching business discovery call</p>
        </section>

        <aside className="growth-card" aria-label="Your coaching business growth goals">
          <div className="card-heading">
            <span>THE GROWTH ROADMAP</span>
            <span className="card-symbol" aria-hidden="true">✳</span>
          </div>
          <div className="growth-goals">
            <div className="goal">
              <span className="goal-label">01 / BUILD CONSISTENCY</span>
              <span className="goal-value">₹5<span>L</span></span>
              <span className="goal-note">Monthly revenue goal</span>
            </div>
            <div className="growth-connector" aria-hidden="true"><span>↓</span></div>
            <div className="goal next-goal">
              <span className="goal-label">02 / SCALE YOUR BUSINESS</span>
              <span className="goal-value">₹10<span>L</span></span>
              <span className="goal-note">Next monthly revenue goal</span>
            </div>
          </div>
          <div className="card-footer"><span className="footer-dot" aria-hidden="true" /> Your content team. Your growth system.</div>
        </aside>
      </main>
      <footer className="site-footer">
        <span>TEAM JAYADEEPIKA</span>
        <span>Build a team. Create consistently. Grow with intention.</span>
      </footer>
    </div>
  );
}

export default App;
