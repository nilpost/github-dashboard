# GitHub Repository Dashboard

A self-hosted dashboard that syncs your GitHub repositories and shows, for each one, which dependencies are outdated and which security alerts are open.

![Repository page listing dependencies with current and latest versions](docs/screenshots/repository.png)

![Dashboard listing synced repositories](docs/screenshots/dashboard.png)

*Screenshots use fictional demo data.*

**Status:** working MVP, meant to be self-hosted. There is no public demo.

## What it does today

| Feature | State |
| --- | --- |
| Repository sync from the GitHub API | Working |
| Outdated dependency check against the npm registry | Working |
| Dependabot alerts per repository | Working, first page of alerts only |
| Portfolio page read from a JSON file in another repository | Working |
| Totals for vulnerabilities and outdated packages on the home page | Not wired up yet, always shows 0 |
| Architecture graphs | Service code exists, screen not built |

## Engineering notes

- Uses existing tools (Dependabot, knip, dependency graph tooling) instead of a home-made scanner.
- React client, Express API and PostgreSQL share types through Drizzle and Zod.
- Data read with the server's GitHub token is limited to named operator accounts, and sign-up is closed in production by default.
- Session auth with scrypt, CSRF protection and rate limiting, with unit and API tests.

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL 12+ (or use Neon for free)
- GitHub Personal Access Token

### Local Development

```bash
# 1. Clone and install
git clone https://github.com/nilpost/github-dashboard.git
cd github-dashboard
npm install

# 2. Set up environment
cp .env.example .env
# Edit .env with your GitHub token, database URL and OPERATOR_USERNAMES
# (the account name you will register, so that it can sync)

# 3. Set up database
npm run db:push

# 4. Start development server
npm run dev
```

Access the app at `http://localhost:5000`

### Production Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions to deploy on Railway with Cloudflare DNS.

## Documentation

- **[CLAUDE.md](CLAUDE.md)** - Project context, architecture map, conventions & gotchas (also auto-loaded by Claude Code)
- **[DEPLOY.md](DEPLOY.md)** - Concise deployment runbook (start here to go live)
- **[DEVELOPMENT.md](DEVELOPMENT.md)** - Local setup, development workflow, troubleshooting
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Railway deployment, Cloudflare DNS configuration
- **[POSTIUSGROUP_SETUP.md](POSTIUSGROUP_SETUP.md)** - Full postiusgroup.com production setup guide
- **[DEPLOYMENT_AUTOMATION.md](DEPLOYMENT_AUTOMATION.md)** - Deployment automation scripts reference
- **[TOOLS_INTEGRATION_STRATEGY.md](TOOLS_INTEGRATION_STRATEGY.md)** - External tools rationale, API examples, implementation guide

## Architecture

### Tech Stack

**Frontend**
- React 18 + TypeScript
- Vite (fast build tooling)
- Tailwind CSS + shadcn/ui
- Wouter (lightweight routing)
- TanStack Query (data fetching)
- Mermaid.js (diagrams)
- Recharts (charts)

**Backend**
- Express.js + Node.js
- Passport.js (authentication)
- Drizzle ORM (type-safe database)
- node-cron (background jobs)
- Octokit (GitHub API)

**Infrastructure**
- PostgreSQL (Neon recommended)
- Railway (hosting)
- Cloudflare (DNS + CDN)

**External Analysis Tools**
- GitHub Dependabot (vulnerability scanning)
- dependency-cruiser (architecture analysis)
- npm-check-updates (version checking)
- knip (unused dependency detection)

### Project Structure

```
.
├── client/                  # React frontend
│   ├── src/
│   │   ├── pages/          # Route components
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities (API, query client)
│   │   └── index.tsx       # Entry point
│   └── index.html
├── server/                  # Express backend
│   ├── services/           # GitHub, dependency, vulnerability services
│   ├── jobs/               # Background cron jobs
│   ├── routes.ts           # API endpoints
│   ├── auth.ts             # Passport.js setup
│   ├── db.ts               # Database connection
│   ├── storage.ts          # Data access layer
│   └── index.ts            # Server entry
├── shared/                  # Shared code
│   └── schema.ts           # Drizzle ORM schema + Zod validation
├── migrations/             # Database migrations
└── docs/                   # Additional documentation
```

## Development

### Running Tests
```bash
npm run check    # TypeScript type checking
npm run build    # Production build
npm run dev      # Development server with HMR
```

### Database Migrations
```bash
npm run db:push  # Apply schema changes
npm run db:drop  # Drop all tables (dev only)
```

### Code Style
- TypeScript for type safety
- ESLint for linting (configured)
- Prettier for formatting
- Tailwind CSS for styling

## Licence

MIT, see [LICENSE](LICENSE).
