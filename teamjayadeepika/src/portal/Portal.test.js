import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Portal from './Portal';
import { api } from './api';

jest.mock('./api', () => ({
  apiConfigured: true,
  api: {
    me: jest.fn(), login: jest.fn(), logout: jest.fn(), activate: jest.fn(),
    overview: jest.fn(), clients: jest.fn(), invite: jest.fn(), renew: jest.fn(),
    profile: jest.fn(),
  },
}));

const admin = { id: 'owner', displayName: 'Owner', email: 'owner@example.test', role: 'ADMIN' };
const client = { id: 'client', displayName: 'Client', email: 'client@example.test', role: 'CLIENT' };

beforeEach(() => {
  jest.resetAllMocks();
  api.me.mockRejectedValue({ status: 401, message: 'Sign in required' });
  api.overview.mockResolvedValue({ totalClients: 2, activeClients: 1, pendingInvites: 1 });
  api.clients.mockResolvedValue({ clients: [], page: 0, pageSize: 25, total: 0 });
});

test('anonymous visitor sees sign in and no admin data is fetched', async () => {
  render(<Portal />);
  expect(await screen.findByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  expect(api.overview).not.toHaveBeenCalled();
  expect(api.clients).not.toHaveBeenCalled();
});

test('admin signs in, sees real account metrics and can create an invitation', async () => {
  api.login.mockResolvedValue(null);
  api.me.mockRejectedValueOnce({ status: 401 }).mockResolvedValue(admin);
  api.invite.mockResolvedValue({ clientId: 'new', token: 'a'.repeat(43), expiresAt: '2027-01-01T00:00:00Z' });
  render(<Portal />);
  await screen.findByRole('heading', { name: 'Welcome back' });
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: admin.email } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'example-only' } });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(await screen.findByRole('heading', { name: 'Welcome, Owner' })).toBeInTheDocument();
  expect(await screen.findByText('Client accounts')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Invite a client' }));
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'New Client' } });
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'new@example.test' } });
  fireEvent.click(screen.getByRole('button', { name: 'Create invitation' }));
  expect(await screen.findByRole('heading', { name: 'Invitation created' })).toBeInTheDocument();
  expect(api.invite).toHaveBeenCalledWith('new@example.test', 'New Client');
});

test('client can see own account but no admin workspace or admin calls', async () => {
  api.me.mockResolvedValue(client);
  api.profile.mockResolvedValue(client);
  api.logout.mockResolvedValue(null);
  render(<Portal />);
  expect(await screen.findByRole('heading', { name: 'Welcome, Client' })).toBeInTheDocument();
  expect(await screen.findByText(client.email)).toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Admin navigation' })).not.toBeInTheDocument();
  expect(api.overview).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument());
});

test('malformed activation link cannot submit an activation', () => {
  render(<Portal activationToken="invalid" />);
  expect(screen.getByRole('alert')).toHaveTextContent('invalid');
  expect(screen.queryByRole('button', { name: 'Activate account' })).not.toBeInTheDocument();
  expect(api.activate).not.toHaveBeenCalled();
});
