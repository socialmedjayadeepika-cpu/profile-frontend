import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('renders positioning and working discovery call destinations', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Turn your expertise into an online coaching business.');
  const links = screen.getAllByRole('link', { name: /book your discovery call/i });
  expect(links).toHaveLength(2);
  links.forEach(link => expect(link).toHaveAttribute('href', '#booking'));
  expect(screen.getByRole('link', { name: /open calendly/i })).toHaveAttribute('href', 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call');
  expect(screen.getByText('Weeks 13–16')).toBeInTheDocument();
});

test('primary navigation links point to real home page sections', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  for (const link of nav.querySelectorAll('a')) {
    const id = link.getAttribute('href').slice(1);
    expect(document.getElementById(id)).toBeInTheDocument();
  }
  expect(screen.getByRole('link', { name: 'Book a call' })).toHaveAttribute('href', '#booking');
});

test('shows Jayadeepika’s portrait in the homepage hero', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: 'Jayadeepika Nadikattu' })).toHaveAttribute('src', expect.stringContaining('/jayadeepika-profile.webp'));
  expect(screen.queryByLabelText('Programme overview')).not.toBeInTheDocument();
});

test('places one inline Calendly booking section immediately after the hero', () => {
  const { container } = render(<App />);
  const booking = screen.getByRole('region', { name: 'Book your discovery call.' });
  expect(container.querySelector('.hero').nextElementSibling).toBe(booking);
  expect(booking.querySelector('.booking-widget')).toHaveAttribute('data-url', 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call');
  expect(document.querySelectorAll('#calendly-widget-script')).toHaveLength(1);
});

test('mobile menu opens, closes on navigation, and returns focus on Escape', () => {
  render(<App />);
  const toggle = screen.getByRole('button', {name: 'Open navigation'});
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(nav).toHaveClass('is-open');
  fireEvent.click(within(nav).getByRole('link', {name: 'Programme'}));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(nav).not.toHaveClass('is-open');
  fireEvent.click(toggle);
  fireEvent.keyDown(nav, {key: 'Escape'});
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});

test('uses the compact Calendly embed on narrow screens without changing the booking destination', () => {
  const originalWidth = window.innerWidth;
  const originalCalendly = window.Calendly;
  const initInlineWidget = jest.fn();
  try {
    window.innerWidth = 390;
    window.Calendly = {initInlineWidget};
    render(<App />);
    expect(initInlineWidget).toHaveBeenCalledWith(expect.objectContaining({
      url: 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call?hide_event_type_details=1&primary_color=152c40',
      resize: true
    }));
    expect(screen.getByRole('link', {name: /open calendly/i})).toHaveAttribute('href', 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call');
  } finally {
    window.innerWidth = originalWidth;
    window.Calendly = originalCalendly;
  }
});
