# Team Jayadeepika — React frontend

The existing public Expert to Coach landing page and Calendly/Zoom booking flow remain intact. Phase 1 adds a lazy-loaded private portal, accessible from the footer or /#portal. Fragment routing avoids changing the public site's deployment routing. Admins can invite clients, see real account counts and manage pending invitations; clients can activate a single-use link and view their own private account. CRM, payments, cohorts and training are follow-up phases.

## Run
From this directory: npm ci --legacy-peer-deps (existing CRA peer dependency resolution), npm start, npm test -- --watchAll=false, npm run build.

## API configuration
Copy .env.example to .env.local for local development (start the backend and local PostgreSQL separately). For production, set REACT_APP_API_BASE_URL=https://api.teamjayadeepika.com as a **public** build variable in Vercel once Railway exposes that HTTPS custom subdomain. Do not put backend secrets in React environment variables. The API deliberately refuses arbitrary origins and uses credentialed requests with session-bound CSRF. Until configured, the private sign-in screen displays a setup notice; the public landing page continues working.

The frontend uses server-authorized roles and HttpOnly cookies (no localStorage JWT/password storage). Admin account is bootstrapped on the backend only; there is no public registration or default password. Invite links use fragments, so the token is not sent in HTTP URLs. Share privately; server stores only digest and invalidates on use/replacement. No messages automatically sent.

Deploy only after reviewing/merging PRs. The PR-only CI workflow runs the React regression tests and production build without deploying. Keep preview deployments disabled; verify on the real HTTPS frontend/API origins before any client account goes live.

Backend repo: https://github.com/socialmedjayadeepika-cpu/profile-backend — see docs/architecture.md for full roadmap and Railway/DB setup. Production access/recovery, MFA and rate-limiting review remain launch gates.
