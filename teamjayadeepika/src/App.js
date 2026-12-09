import './App.css';

const bookingUrl = 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call';
const phases = [
  ['01', 'Weeks 1–4', 'Build your foundation', 'Validate your niche, define your audience, design your offer and set up a simple coaching business.'],
  ['02', 'Weeks 5–8', 'Build your presence', 'Create an organic content strategy, build authority and start conversations with potential clients.'],
  ['03', 'Weeks 9–12', 'Convert interest into clients', 'Practice discovery calls, qualify leads, follow up and onboard paying clients.'],
  ['04', 'Weeks 13–16', 'Make it repeatable', 'Review your results, improve your sales and delivery systems, and build processes for a lean team.'],
];

function BookingLink({children = 'Book your discovery call', className = ''}) {
  return <a className={'booking-button ' + className} href={bookingUrl} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>;
}

function BrandLogo() {
  return <img className="brand-mark" src={`${process.env.PUBLIC_URL}/tj-logo.svg`} alt="" aria-hidden="true" width="42" height="42" />;
}

function App() {
  return (
    <div className="landing-page">
      <a className="skip-link" href="#top">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top"><BrandLogo /><span>Team Jayadeepika<small>EXPERT TO COACH</small></span></a>
        <nav className="primary-nav" aria-label="Main navigation">
          <a href="#top">Home</a>
          <a href="#about">Who it's for</a>
          <a href="#programme">Programme</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="nav-cta" href="#contact">Book a call <span aria-hidden="true">↗</span></a>
      </header>
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true" /> FOR EXPERTS & ASPIRING COACHES</p>
            <h1 id="hero-title">Turn your expertise into an <em>online coaching business.</em></h1>
            <p className="hero-description">Build a high-value coaching offer, attract clients organically through your personal brand, and develop a business you can run with a lean team.</p>
            <BookingLink />
            <p className="call-note">Free 30-minute Zoom call · Choose your slot & complete a short application.</p>
          </div>
          <aside className="hero-card" aria-label="Programme overview">
            <div className="card-top"><span>THE EXPERT TO COACH PROGRAMME</span><span aria-hidden="true">✳</span></div>
            <div className="duration"><strong>16</strong><span>weeks of<br/>guided implementation</span></div>
            <div className="hero-steps"><span>01 &nbsp; Strategy & offer</span><span>02 &nbsp; Personal brand & leads</span><span>03 &nbsp; Sales & onboarding</span><span>04 &nbsp; Repeatable systems</span></div>
            <p>Live group training · Individual feedback · Practical assignments</p>
          </aside>
        </section>
        <section id="about" className="fit-section" aria-labelledby="fit-title">
          <div><p className="eyebrow">WHO IT IS FOR</p><h2 id="fit-title">You bring the expertise.<br/>We guide the business.</h2></div>
          <ul><li>You have a credible skill, professional experience or a transformation you can teach.</li><li>You want to launch a coaching programme or have started but lack a clear business system.</li><li>You are ready to implement weekly, receive feedback and build organically.</li></ul>
        </section>
        <section id="programme" className="programme" aria-labelledby="programme-title">
          <p className="eyebrow">YOUR IMPLEMENTATION ROADMAP</p><h2 id="programme-title">Four phases. One clear direction.</h2>
          <p className="section-description">One common business-building curriculum with examples tailored to your expertise and individual feedback along the way.</p>
          <div className="phase-grid">{phases.map(([number,weeks,title,description]) => <article className="phase-card" key={number}><div className="phase-meta"><span>{number}</span><span>{weeks}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>
        <section id="faq" className="faq-section" aria-labelledby="faq-title">
          <div className="faq-intro">
            <p className="eyebrow">GOOD TO KNOW</p>
            <h2 id="faq-title">Frequently asked questions.</h2>
            <p className="section-description">A few things to know before we speak.</p>
          </div>
          <div className="faq-list">
            <details><summary>Who is the programme designed for?</summary><p>Experts, professionals and aspiring coaches who have a credible skill or transformation to teach and want to build an online coaching business.</p></details>
            <details><summary>How long is the programme?</summary><p>The programme runs for 16 weeks, with live group training, individual feedback and practical assignments across four implementation phases.</p></details>
            <details><summary>Do I need an existing coaching business?</summary><p>No. The programme is designed for people who want to launch a coaching offer as well as those who have started but need a clearer business system.</p></details>
            <details><summary>What happens on the discovery call?</summary><p>On a free 30-minute Zoom call, we discuss your expertise, your goals, your challenges and whether the programme is a good fit for you.</p></details>
          </div>
        </section>
        <section id="contact" className="closing" aria-labelledby="closing-title">
          <div><p className="eyebrow">READY TO BUILD?</p><h2 id="closing-title">Let's find out if we're the right fit.</h2><p>Discuss your expertise, business goals, challenges and the programme investment on your discovery call.</p></div>
          <div><BookingLink/><p className="closing-note">Guidance, systems and feedback are provided; client and revenue outcomes depend on your implementation and market.</p></div>
        </section>
      </main>
      <footer className="site-footer">
        <div><a className="brand footer-brand" href="#top"><BrandLogo /><span>Team Jayadeepika</span></a><p>Build with clarity. Grow with intention.</p></div>
        <nav aria-label="Footer navigation"><a href="#about">Who it's for</a><a href="#programme">Programme</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></nav>
      </footer>
    </div>
  );
}
export default App;
