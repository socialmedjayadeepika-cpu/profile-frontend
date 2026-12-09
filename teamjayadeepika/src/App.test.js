import { render, screen } from '@testing-library/react';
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
