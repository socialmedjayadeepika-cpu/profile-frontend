import { useEffect, useRef, useState } from 'react';
import './App.css';

const bookingUrl = 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call';
const phases = [
  ['01', 'Weeks 1–4', 'Build your foundation', 'Validate your niche, define your audience, design your offer and set up a simple coaching business.'],
  ['02', 'Weeks 5–8', 'Build your presence', 'Create an organic content strategy, build authority and start conversations with potential clients.'],
  ['03', 'Weeks 9–12', 'Convert interest into clients', 'Practice discovery calls, qualify leads, follow up and onboard paying clients.'],
  ['04', 'Weeks 13–16', 'Make it repeatable', 'Review your results, improve your sales and delivery systems, and build processes for a lean team.'],
];

function BookingLink({children = 'Book your discovery call', className = ''}) {
  return <a className={'booking-button ' + className} href="#booking">{children}<span aria-hidden="true">↓</span></a>;
}

function BookingSection() {
  const widgetRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const parent = widgetRef.current;
    if (!parent) return undefined;

    let active = true;
    let script = document.getElementById('calendly-widget-script');
    const initialize = () => {
      if (!active || !window.Calendly?.initInlineWidget) {
        if (active) setStatus('error');
        return;
      }
      try {
        parent.replaceChildren();
        window.Calendly.initInlineWidget({
          // The website already explains the call; avoid repeating the full event
          // description on small screens. Keep the desktop embed unchanged.
          url: window.innerWidth <= 700 ? `${bookingUrl}?hide_event_type_details=1&primary_color=152c40` : bookingUrl,
          parentElement: parent,
          resize: true,
        });
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    };
    const handleError = () => {
      if (active) setStatus('error');
    };

    if (window.Calendly?.initInlineWidget) {
      initialize();
    } else {
      const newScript = !script;
      if (newScript) {
        script = document.createElement('script');
        script.id = 'calendly-widget-script';
        script.src = 'https://assets.calendly.com/assets/external/widget.js';
        script.async = true;
      }
      script.addEventListener('load', initialize);
      script.addEventListener('error', handleError);
      if (newScript) document.head.appendChild(script);
    }

    return () => {
      active = false;
      script?.removeEventListener('load', initialize);
      script?.removeEventListener('error', handleError);
      parent.replaceChildren();
    };
  }, []);

  return (
    <section id="booking" className="booking-section" aria-labelledby="booking-title">
      <div className="booking-intro">
        <p className="eyebrow">LET'S TALK ABOUT YOUR BUSINESS</p>
        <h2 id="booking-title">Book your discovery call.</h2>
        <p className="section-description">Choose a date and time that works for you. Your free 30-minute Zoom call is the first step towards building your coaching business.</p>
      </div>
      <div className="booking-calendar">
        {status === 'loading' && <p className="calendar-status" role="status">Loading available appointments…</p>}
        {status === 'error' && <p className="calendar-status" role="status">The calendar is currently unavailable. You can still book directly using the link below.</p>}
        <div
          className="booking-widget"
          ref={widgetRef}
          data-url={bookingUrl}
          hidden={status === 'error'}
        />
      </div>
      <p className="booking-fallback">Prefer to book in a separate tab? <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Open Calendly <span aria-hidden="true">↗</span></a></p>
    </section>
  );
}

function BrandLogo() {
  return <img className="brand-mark" src={`${process.env.PUBLIC_URL}/tj-logo.svg`} alt="" aria-hidden="true" width="42" height="42" />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <div className="landing-page">
      <a className="skip-link" href="#top">Skip to content</a>
      <header className="site-header" onKeyDown={handleMenuKeyDown}>
        <a className="brand" href="#top" onClick={closeMenu}><BrandLogo /><span>Team Jayadeepika<small>EXPERT TO COACH</small></span></a>
        <a className="nav-cta" href="#booking" onClick={closeMenu}>Book a call <span aria-hidden="true">↓</span></a>
        <button type="button" className="menu-toggle" ref={menuButtonRef}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen} aria-controls="primary-navigation"
          onClick={() => setMenuOpen(open => !open)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#top" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>Who it's for</a>
          <a href="#programme" onClick={closeMenu}>Programme</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
        </nav>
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
          <div className="hero-portrait">
            <img src={`${process.env.PUBLIC_URL}/jayadeepika-profile.webp`} alt="Jayadeepika Nadikattu" fetchPriority="high" />
          </div>
        </section>
        <BookingSection />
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
        <nav aria-label="Footer navigation"><a href="#about">Who it's for</a><a href="#programme">Programme</a><a href="#faq">FAQs</a><a href="#contact">Contact</a><a href="#portal">Client / admin login</a></nav>
      </footer>
    </div>
  );
}
export default App;
