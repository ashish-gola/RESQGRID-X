# RESQGRID X

**Remember. Investigate. Verify. Prevent.**

RESQGRID X is a synthetic demonstration of an AI-powered infrastructure reliability and maintenance intelligence platform. Its product concept brings asset records, incident patterns, repair verification, climate scenarios, maintenance planning, and evidence review into a single operational interface.

> **Demo notice:** This repository currently provides a front-end demonstration. Assets, incidents, locations, indicators, financial figures, recommendations, and map markers are synthetic. They are not verified municipal records, engineering guidance, or live operational data.

## Contents

- [Product overview](#product-overview)
- [Current capabilities](#current-capabilities)
- [Technology](#technology)
- [Requirements](#requirements)
- [Run locally](#run-locally)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Data, security, and limitations](#data-security-and-limitations)
- [Validation](#validation)
- [Production deployment](#production-deployment)
- [Next steps](#next-steps)

## Product overview

RESQGRID X is designed to help infrastructure teams move beyond isolated complaint tracking. The intended workflow is to:

1. Find an infrastructure asset and review its history.
2. Examine recurring incidents and possible relationships between assets.
3. Submit repair evidence and request human verification.
4. Explore hypothetical climate stress and maintenance budget scenarios.
5. Review recommendations alongside their supporting evidence and limitations.

The interface uses a dark, command-center visual system, responsive navigation, synthetic dashboard analytics, and separate workspaces for the platform's major modules.

## Current capabilities

- **Public landing page:** product positioning, module overview, and navigation to the demo.
- **Command center:** synthetic KPI cards, incident/repair trend chart, incident distribution, critical asset table, and example insights.
- **Infrastructure explorer:** sample infrastructure records presented in a searchable-explorer-style layout.
- **Incident management:** module workspace using sample asset records.
- **Failure chain intelligence:** illustrative relationship graph for a hypothetical drain → waterlogging → road deterioration chain.
- **Repair Truth Engine:** example before/after evidence and a verification-oriented interface.
- **Climate stress simulator:** interactive-style scenario inputs and clearly labeled hypothetical results.
- **Budget impact simulator:** example maintenance strategy comparisons.
- **AI intelligence center:** example recommendation and human-review workspace.
- **Evidence and audit center, synthetic city map, user management, and settings:** navigable module workspaces.
- **Responsive application shell:** sidebar navigation, mobile menu, profile display, and page headers.

The module screens are currently a visual/interaction prototype; they are not all connected to persistent application data or complete operational workflows.

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons
- Recharts for dashboard charts
- Framer Motion is installed for future motion work
- Prisma packages are installed, but a database schema, migrations, and database-backed features are not yet implemented

## Requirements

- Node.js compatible with the installed Next.js version
- npm

Confirm your installed versions with:

```powershell
node --version
npm --version
```

## Run locally

From the repository root in PowerShell:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create and run a production build locally:

```powershell
npm run build
npm run start
```

No environment variables are currently required by the implemented demo. Do not add production secrets to client-side code or commit them to the repository.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/login` | Demo sign-in screen; does not authenticate users |
| `/dashboard` | Infrastructure command center |
| `/infrastructure` | Infrastructure explorer |
| `/incidents` | Incident management workspace |
| `/failure-chain` | Failure chain intelligence workspace |
| `/repair` | Repair evidence and verification workspace |
| `/climate` | Hypothetical climate stress scenario |
| `/budget` | Budget and maintenance strategy comparison |
| `/ai` | Recommendation and human-review workspace |
| `/evidence` | Evidence and audit workspace |
| `/map` | Synthetic city map |
| `/users` | User management workspace |
| `/settings` | Settings workspace |

## Project structure

```text
app/
  [...slug]/page.tsx     Shared pages for module routes
  dashboard/page.tsx    Command center dashboard
  login/page.tsx         Demo sign-in screen
  globals.css            Global styles and design tokens
  layout.tsx             Root layout and metadata
  page.tsx               Public landing page
components/
  AppShell.tsx           Sidebar, navigation, and application header
lib/
  data.ts                Synthetic dashboard and asset records
public/                  Static assets
```

The module routes share a catch-all route and static route parameters. The dashboard reads its current synthetic values from `lib/data.ts`.

## Data, security, and limitations

This version is a UI prototype, not a production infrastructure management system:

- The displayed asset records and dashboard figures are hard-coded synthetic demo data; they are not stored in a database.
- The login screen is not connected to authentication, session management, or role-based access control.
- Create, edit, upload, approve, export, and notification workflows are not fully implemented or persisted.
- AI recommendations are illustrative content. There is no model/API integration, recommendation audit log, or evidence-based confidence calculation.
- Climate and budget outputs are examples, not outputs from certified engineering or financial models.
- The map is a synthetic visualization and does not use a live map provider or verified municipal coordinates.
- Prisma dependencies are present, but database configuration, schema, migrations, and seed data are not yet available.

Do not use the demonstration to make safety-critical, engineering, budget, or public-service decisions. Before production use, implement and validate the backend, data model, authorization, file handling, audit controls, and domain-reviewed calculations.

## Validation

Available project checks:

```powershell
npm run typecheck
npm run lint
npm run build
```

There are currently no dedicated unit, integration, or end-to-end test suites configured.

## Production deployment

The application can be deployed to a Next.js-compatible host such as Vercel:

1. Push the repository to GitHub.
2. Import the repository into the hosting provider.
3. Use the default Next.js build and start configuration.
4. Deploy and verify the landing page and application routes.

The current demonstration does not require environment variables. A production deployment should not be considered operational until the limitations above—especially authentication, authorization, persistent storage, evidence uploads, and workflow auditing—are addressed.

## Next steps

1. Add a validated relational schema, migrations, and deterministic synthetic-data seed.
2. Implement server-side asset and incident APIs and connect the UI to persistent records.
3. Add authentication, session handling, and role-based permissions.
4. Implement secure evidence uploads and auditable repair review workflows.
5. Replace illustrative climate and budget outputs with documented, domain-reviewed calculations.
6. Add AI integrations only behind server-side validation, evidence traceability, error handling, and human approval.
7. Add focused unit, integration, accessibility, and end-to-end workflow tests.
