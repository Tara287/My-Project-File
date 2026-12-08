# StudyPulse — Source Code Handover

**Project:** AI-Based Student Performance Management System
**Application name:** StudyPulse
**Published URL:** https://studentpredi-axqp9s5k.manus.space/
**Handover date:** 20 November 2026
**Known published checkpoint:** `26b8c7c0cbf6a93ca3df78a40a589b49f6156400`

## 1. What is included

This handover contains the complete tracked StudyPulse source for the controlled pilot. It includes the React/TypeScript client, Express/tRPC server boundary, Drizzle/MySQL starter layer, route manifest, deployment files, tests, project plan and the secret-free `.env.example` template.

The source intentionally excludes `node_modules`, `dist`, `.git`, local environment files, runtime logs, coverage output and any credentials. The academic report is a separate user-facing deliverable and is not part of this source package.

## 2. Technology stack

- React 19, TypeScript 5.9 and Vite 7
- Express 4 with the Manus tRPC starter boundary
- Drizzle ORM with MySQL support
- Tailwind CSS 4, lucide-react, sonner, wouter and Recharts
- Vitest for automated tests
- Node.js 22 runtime and pnpm 10.18.0

## 3. Project structure

- `client/src/App.tsx` — login gate, pilot identities, role selection, session state and route shell.
- `client/src/pages/Home.tsx` — faculty workspace, authorized roster, student review drawer, governance views and private student dashboard.
- `client/src/index.css` — StudyPulse visual system, responsive layout and dashboard presentation.
- `client/src/components/` — shared UI and error-boundary components.
- `server/_core/index.ts` — Express startup, health endpoint, platform configuration endpoint, tRPC mount and static serving.
- `server/routers.ts` — tRPC starter boundary for future domain procedures.
- `server/db.ts` — lazy Drizzle/MySQL connection and starter user persistence.
- `drizzle/schema.ts` and `drizzle/0000_initial_users.sql` — current database starter schema.
- `public/manus-routes.json` — published page route manifest.
- `Dockerfile` — production container installation, build and start contract.
- `plan.md` and `TODO.md` — implementation decisions and future production increments.

## 4. Pilot access identities

All pilot accounts use the shared demonstration password `demo123`. These are controlled demo identities, not production credentials.

### Faculty

| Pilot ID | Display name | Authorized subjects |
|---|---|---|
| `faculty.priya` | Dr. Priya Nair | All subjects |
| `faculty.kshah` | Prof. K. Shah | Java, Python, Web Development |
| `faculty.ravi` | Dr. Ravi Menon | DSA / Data Structures, DBMS, Operating Systems |

### Students

| Pilot ID | Display name | Private record |
|---|---|---|
| `student.meera` | Meera Iyer | `STU-1765` |
| `student.aarav` | Aarav Menon | `STU-1842` |
| `student.rohan` | Rohan Das | `STU-1921` |
| `student.ananya` | Ananya Rao | `STU-1654` |

Faculty views are filtered by the signed-in faculty member’s authorized subject scope. Student views render only the signed-in student’s own pilot record and subject dashboard.

## 5. Application routes

| Route | Purpose |
|---|---|
| `/` | Overview workspace after sign-in |
| `/overview` | Faculty overview |
| `/students` | Authorized faculty roster and student review drawer |
| `/models` | Model registry and approval gates |
| `/ai-guild` | Human-first AI guidance and responsible-use prompts |
| `/data-quality` | Data readiness and validation presentation |
| `/reports` | Aggregate performance-management reporting view |
| `/audit-log` | Browser-local pilot activity record |
| `/settings` | Workspace, access and governance settings |
| `/student` | Private student view route |
| `/api/health` | Unauthenticated runtime health response |
| `/manus-routes.json` | Published page route manifest |

## 6. Local setup

Requirements: Node.js 22 or compatible modern Node runtime, Corepack, and pnpm 10.18.0.

```bash
cd studentpredict
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm install --frozen-lockfile
cp .env.example .env
pnpm check
pnpm test
pnpm dev
```

The development server listens on `PORT` (default `3000`). The pilot UI can run without a database because its demonstration records and browser-local pilot interactions are client-side. `DATABASE_URL` is optional for the current starter data layer; it must be supplied through a protected runtime environment when database-backed work is added.

## 7. Production build and run

```bash
pnpm check
pnpm build
PORT=3000 NODE_ENV=production pnpm start
```

The Dockerfile performs the same dependency installation and build inside the container and starts `dist/index.js`. The application honors `PORT` and exposes port `3000` by default.

## 8. Validation evidence for this handover

The following checks were run against the clean project state before packaging:

- `pnpm check` — passed.
- `pnpm build` — passed. Vite emits one expected non-fatal warning for the platform-owned `/api/platform/config.js` script; the generated client and server bundles were produced successfully.
- `pnpm test` — passed: 2 test files and 6 tests.
- Local production server — passed `/api/health`, `/manus-routes.json`, `/`, and `/student` checks.
- Published application — `/api/health` returned `{"status":"ok"}` and `/manus-routes.json` returned HTTP 200.
- Published version metadata — confirmed checkpoint `26b8c7c0cbf6a93ca3df78a40a589b49f6156400`.
- Managed browser reproduction — faculty login, faculty roster, student review drawer, student login, private student dashboard and subject switching rendered successfully without a client exception.
- Published console logs — showed normal server startup and no application crash stack.

## 9. Crash investigation result

The reported crash could not be reproduced in the published application during this handover pass. The published container was healthy, the live checkpoint matched the local source, and the browser flows above completed normally. The stored browser evidence contained Vite development-server disconnect messages but no React exception; those messages describe a Preview/dev-server interruption rather than a published-container crash.

Because no confirmed application defect was observed, no speculative application behavior was changed. This preserves the known-good published checkpoint and avoids introducing an unrelated regression.

## 10. Important production limitations

This checkpoint is a controlled pilot and must not be represented as a fully production-enforced academic system yet:

1. Pilot login identities and passwords are defined in `client/src/App.tsx`; production authentication and server-side RBAC are not connected.
2. Student, faculty and governance records are seeded demonstration data in the client. Pilot actions are stored in browser `localStorage`, which is not durable, shared or tamper-resistant.
3. The current Drizzle schema contains the starter `users` table only. Cohorts, subjects, assessments, attendance, interventions, coordinator messages, model versions and audit events still need durable domain tables and migrations.
4. The model registry and performance signals are representative pilot views. A production model service, model-card evidence, monitoring, calibration, drift controls and retraining process must be integrated before operational use.
5. Upload, export, notification, support-note and similar controls are pilot walkthrough actions unless explicitly marked as local pilot persistence.
6. Production deployment requires institutional authentication, least-privilege authorization, privacy/retention policy, security review, accessibility review, backup/restore, observability and incident response.

The correct reviewer framing is: **a functioning, responsive StudyPulse pilot with role-aware UI and governance-oriented workflows, prepared for the next backend and production-hardening increment.**

## 11. Recommended reviewer demonstration

1. Open the published URL and sign in as `faculty.priya` / `demo123`.
2. Show the overview, cohort outlook, support queue and authorized subject selector.
3. Open **Students**, select a record and explain the model version, probability, evidence cutoff, human-review language and suggested support action.
4. Open **Model registry**, **AI Guild**, **Data quality**, **Reports** and **Audit log** to demonstrate the governance workflow.
5. Sign out and sign in as `student.meera` / `demo123`.
6. Demonstrate that the student sees only the private multi-subject view, coordinator, action plan, planner and support-request/message controls.
7. Explain clearly that the current checkpoint is a controlled pilot and identify the server-side RBAC and durable persistence increment as the next implementation stage.
