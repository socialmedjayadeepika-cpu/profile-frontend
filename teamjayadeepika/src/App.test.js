import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the coaching landing page and the updated Calendly booking link', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('5 Lakhs A Month');
  expect(screen.getByRole('link', { name: 'BOOK A CALL WITH OUR TEAM' })).toHaveAttribute('href', 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call');
});
