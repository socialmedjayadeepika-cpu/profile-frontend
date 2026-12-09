import { render, screen } from '@testing-library/react';
import App from './App';

test('renders positioning and working discovery call destinations', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Turn your expertise into an online coaching business.');
  const links = screen.getAllByRole('link', { name: /book your discovery call/i });
  expect(links).toHaveLength(2);
  links.forEach(link => expect(link).toHaveAttribute('href', 'https://calendly.com/jayadeepikanadikattu/coaching-business-discovery-call'));
  expect(screen.getByText('Weeks 13–16')).toBeInTheDocument();
});
