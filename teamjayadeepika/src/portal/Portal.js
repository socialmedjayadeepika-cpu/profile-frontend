import { useCallback, useEffect, useState } from 'react';
import { api, apiConfigured } from './api';
import './Portal.css';

function Logo() {
  return <a className="tj-portal-brand" href="#top">
    <img src={process.env.PUBLIC_URL + '/tj-logo.svg'} alt="" width="43" height="43" />
    <span>Team Jayadeepika<small>EXPERT TO COACH</small></span>
  </a>;
}

function Notice({ children, error = false }) {
  return <p className={'tj-notice' + (error ? ' tj-notice-error' : '')} role={error ? 'alert' : 'status'}>{children}</p>;
}

function AuthScreen({ token, onLogin, onActivated }) {
  const activating = token !== undefined;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const invalidToken = activating && !/^[A-Za-z0-9_-]{43}$/.test(token);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (activating && (password !== confirmation || [...password].length < 14 || new TextEncoder().encode(password).length > 72)) {
      setError('Choose a matching password of at least 14 characters and at most 72 UTF-8 bytes.');
      return;
    }
    setBusy(true);
    try {
      if (activating) {
        await api.activate(token, password);
        setPassword('');
        setConfirmation('');
        onActivated();
      } else {
        await api.login(email, password);
        setPassword('');
        onLogin(await api.me());
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return <main className="tj-auth">
    <div className="tj-auth-message">
      <p className="tj-kicker">EXPERT TO COACH</p>
      <h1>Your business journey, organized.</h1>
      <p>A private workspace for the 16-week implementation programme.</p>
      <div className="tj-auth-divider" />
      <p className="tj-auth-subtle">Build with clarity. Grow with intention.</p>
    </div>
    <section className="tj-auth-card" aria-labelledby="tj-auth-title">
      <p className="tj-kicker">{activating ? 'CLIENT ACTIVATION' : 'PRIVATE WORKSPACE'}</p>
      <h2 id="tj-auth-title">{activating ? 'Activate your account' : 'Welcome back'}</h2>
      <p>{activating ? 'Set a strong password for your invited client account.' : 'Sign in with the email associated with your account.'}</p>
      {!apiConfigured ? <Notice>The portal is being prepared. Online sign-in will be available after the backend is connected.</Notice>
        : invalidToken ? <Notice error>This invitation link is invalid. Please request a new link from the team.</Notice>
        : <form onSubmit={submit} className="tj-form">
          {!activating && <label>Email address<input type="email" name="email" autoComplete="username" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} /></label>}
          <label>{activating ? 'Create password' : 'Password'}<input type="password" name="password" autoComplete={activating ? 'new-password' : 'current-password'} required minLength={activating ? 14 : undefined} maxLength={72} value={password} onChange={e => setPassword(e.target.value)} /></label>
          {activating && <label>Confirm password<input type="password" autoComplete="new-password" required minLength={14} maxLength={72} value={confirmation} onChange={e => setConfirmation(e.target.value)} /></label>}
          {error && <Notice error>{error}</Notice>}
          <button className="tj-primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : activating ? 'Activate account' : 'Sign in'}</button>
        </form>}
      <p className="tj-auth-help">Client access is invitation-only. Contact the team if you need help accessing your account.</p>
      {activating && <a className="tj-text-link" href="#portal">Return to sign in</a>}
    </section>
  </main>;
}

const dateLabel = value => value ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '—';

function InvitePanel({ result, onClose }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.origin + '/#activate=' + encodeURIComponent(result.token);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return <section className="tj-invite-panel" aria-label="Client invitation">
    <div className="tj-panel-heading">
      <div><h3>Invitation created</h3><p>Share privately with the intended client. This one-time link expires {dateLabel(result.expiresAt)}.</p></div>
      <button type="button" className="tj-secondary" onClick={onClose}>Close</button>
    </div>
    <label className="tj-form">Activation link<input readOnly value={url} onFocus={e => e.target.select()} /></label>
    <button type="button" className="tj-primary" onClick={copy}>Copy invitation link</button>
    <p className="tj-muted" role="status">{copied ? 'Link copied.' : 'You can also select and copy the link manually. It is not sent automatically.'}</p>
  </section>;
}

function AdminDashboard({ identity, onExpired }) {
  const [tab, setTab] = useState('overview');
  const [data, setData] = useState(null);
  const [directory, setDirectory] = useState(null);
  const [page, setPage] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [invite, setInvite] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([api.overview(), api.clients(page)])
      .then(([overview, clients]) => {
        if (active) { setData(overview); setDirectory(clients); }
      })
      .catch(e => {
        if (!active) return;
        if (e.status === 401 || e.status === 403) onExpired();
        else setError(e.message);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [page, refresh, onExpired]);

  async function create(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setInvite(null);
    try {
      setInvite(await api.invite(email, name));
      setEmail('');
      setName('');
      setPage(0);
      setRefresh(n => n + 1);
    } catch (e) {
      if (e.status === 401 || e.status === 403) onExpired();
      else setError(e.message);
    } finally { setBusy(false); }
  }

  async function renew(id) {
    setBusy(true);
    setError('');
    setInvite(null);
    try {
      setInvite(await api.renew(id));
      setRefresh(n => n + 1);
    } catch (e) {
      if (e.status === 401 || e.status === 403) onExpired();
      else setError(e.message);
    } finally { setBusy(false); }
  }

  return <div className="tj-workspace">
    <aside className="tj-sidebar">
      <p className="tj-kicker">ADMIN WORKSPACE</p>
      <nav aria-label="Admin navigation">
        <button type="button" aria-current={tab === 'overview' ? 'page' : undefined} onClick={() => setTab('overview')}>Overview</button>
        <button type="button" aria-current={tab === 'clients' ? 'page' : undefined} onClick={() => setTab('clients')}>Clients & invitations</button>
      </nav>
      <div className="tj-sidebar-note"><strong>Expert to Coach</strong><span>16-week implementation programme</span></div>
    </aside>
    <main className="tj-dashboard">
      <header className="tj-dashboard-heading">
        <div><p className="tj-kicker">{tab === 'overview' ? 'CONSULTANCY OVERVIEW' : 'ACCOUNT MANAGEMENT'}</p>
          <h1>{tab === 'overview' ? 'Welcome, ' + identity.displayName : 'Clients & invitations'}</h1>
          <p>{tab === 'overview' ? 'Manage access to your private programme workspace.' : 'Invite clients and manage pending account activations.'}</p></div>
        {tab === 'overview' && <button type="button" className="tj-primary" onClick={() => setTab('clients')}>Invite a client</button>}
      </header>
      {error && <Notice error>{error}</Notice>}
      {loading && <Notice>Loading workspace…</Notice>}
      {tab === 'overview' && <>
        {data && <div className="tj-metrics">
          {[['Client accounts', data.totalClients], ['Active accounts', data.activeClients], ['Pending activation', data.pendingInvites]].map(([label, value]) =>
            <div className="tj-metric" key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>}
        <section className="tj-panel">
          <h2>Your workspace</h2>
          <p>Invite clients after you confirm their access. Account activation is separate from programme enrolment and payment status.</p>
          <button type="button" className="tj-secondary" onClick={() => setTab('clients')}>Manage client access</button>
        </section>
        <section className="tj-panel">
          <h2>Programme management</h2>
          <div className="tj-roadmap-list">
            {['Discovery calls & sales CRM', 'Enrolment & payments', 'Cohorts & training resources', 'Weekly assignments & feedback', 'Client progress'].map(label =>
              <div key={label}><span>{label}</span><span className="tj-status">Planned</span></div>)}
          </div>
        </section>
      </>}
      {tab === 'clients' && <>
        <section className="tj-panel">
          <h2>Invite a client</h2>
          <form className="tj-form tj-invite-form" onSubmit={create}>
            <label>Full name<input required maxLength={120} value={name} onChange={e => setName(e.target.value)} /></label>
            <label>Email address<input required type="email" maxLength={254} value={email} onChange={e => setEmail(e.target.value)} /></label>
            <button className="tj-primary" type="submit" disabled={busy}>{busy ? 'Working…' : 'Create invitation'}</button>
          </form>
        </section>
        {invite && <InvitePanel key={invite.token} result={invite} onClose={() => setInvite(null)} />}
        <section className="tj-panel">
          <div className="tj-panel-heading"><div><h2>Client directory</h2><p>Account access status only</p></div>
            <button className="tj-secondary" onClick={() => setRefresh(n => n + 1)} disabled={loading || busy}>Refresh</button></div>
          {directory && directory.clients.length === 0 && <p className="tj-empty">No client accounts yet. Create an invitation to get started.</p>}
          {directory && directory.clients.length > 0 && <ul className="tj-client-list">
            {directory.clients.map(client => <li key={client.id}>
              <div className="tj-client-identity"><strong>{client.displayName}</strong><span>{client.email}</span></div>
              <span className={'tj-status ' + (client.status === 'ACTIVE' ? 'tj-status-active' : '')}>{client.status.toLowerCase()}</span>
              {client.status !== 'ACTIVE' && <button className="tj-secondary" type="button" disabled={busy} onClick={() => renew(client.id)}>Replace invite</button>}
            </li>)}
          </ul>}
          {directory && <div className="tj-pagination">
            <button type="button" className="tj-secondary" disabled={page === 0 || loading} onClick={() => setPage(p => p - 1)}>Previous</button>
            <span>Page {page + 1} · {directory.total} accounts</span>
            <button type="button" className="tj-secondary" disabled={(page + 1) * directory.pageSize >= directory.total || loading} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>}
        </section>
      </>}
    </main>
  </div>;
}

function ClientDashboard({ identity, onExpired }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    api.profile().then(data => { if (active) setProfile(data); })
      .catch(e => { if (active) { if ([401, 403].includes(e.status)) onExpired(); else setError(e.message); } });
    return () => { active = false; };
  }, [onExpired]);
  return <main className="tj-client-dashboard">
    <p className="tj-kicker">CLIENT WORKSPACE</p>
    <h1>Welcome, {identity.displayName}</h1>
    <p>Your private Expert to Coach account.</p>
    <section className="tj-panel">
      <h2>Account details</h2>
      {error && <Notice error>{error}</Notice>}
      {!profile && !error && <Notice>Loading your account…</Notice>}
      {profile && <dl className="tj-profile"><div><dt>Name</dt><dd>{profile.displayName}</dd></div><div><dt>Email</dt><dd>{profile.email}</dd></div><div><dt>Account access</dt><dd><span className="tj-status tj-status-active">Active</span></dd></div></dl>}
    </section>
    <section className="tj-panel"><h2>Expert to Coach programme</h2><p>Programme enrolment, resources and assignments will be available in future updates. Account activation alone does not confirm enrolment.</p></section>
  </main>;
}

export default function Portal({ activationToken }) {
  const [identity, setIdentity] = useState(null);
  const [checking, setChecking] = useState(apiConfigured && activationToken === undefined);
  const [message, setMessage] = useState('');
  const [logoutBusy, setLogoutBusy] = useState(false);
  useEffect(() => {
    let active = true;
    if (!apiConfigured || activationToken !== undefined) return undefined;
    setChecking(true);
    api.me().then(data => { if (active) setIdentity(data); })
      .catch(e => { if (active && e.status !== 401) setMessage(e.message); })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [activationToken]);

  const expired = useCallback(() => {
    setIdentity(null);
    setMessage('Your session has expired. Please sign in again.');
  }, []);

  async function logout() {
    setLogoutBusy(true);
    setMessage('');
    try {
      await api.logout();
      setIdentity(null);
    } catch (e) {
      if (e.status === 401) expired();
      else setMessage('Could not confirm sign-out. Please retry.');
    } finally { setLogoutBusy(false); }
  }

  return <div className="tj-portal">
    <header className="tj-portal-header">
      <Logo />
      {identity && activationToken === undefined ? <div className="tj-user-controls"><span className="tj-role">{identity.role === 'ADMIN' ? 'Admin' : 'Client'}</span>
        <button className="tj-secondary" type="button" disabled={logoutBusy} onClick={logout}>{logoutBusy ? 'Signing out…' : 'Sign out'}</button></div>
        : <a className="tj-text-link" href="#top">Back to website</a>}
    </header>
    {message && <div className="tj-message"><Notice>{message}</Notice></div>}
    {activationToken !== undefined ? <AuthScreen key={activationToken} token={activationToken} onLogin={setIdentity}
      onActivated={() => { setMessage('Account activated. You can now sign in.'); window.location.hash = 'portal'; }} />
      : checking ? <div className="tj-message"><Notice>Checking your session…</Notice></div>
      : !identity ? <AuthScreen onLogin={data => { setIdentity(data); setMessage(''); }} />
      : identity.role === 'ADMIN' ? <AdminDashboard identity={identity} onExpired={expired} />
      : identity.role === 'CLIENT' ? <ClientDashboard identity={identity} onExpired={expired} />
      : <div className="tj-message"><Notice error>Your account does not have portal access.</Notice></div>}
  </div>;
}
