# DerbyLog: Architecture

| | |
|---|---|
| **Author** | Mutombo Kabau |
| **Version** | v0.4 (draft) |
| **Date** | 31 Dec 2026 |
| **Related** | [PRD](./PRD.md) |

---

## 1. Introduction & Scope

DerbyLog is a central platform for South African school sports data. Today, fixtures and results are scattered across Facebook pages, Instagram pages and school websites. DerbyLog stores, updates and shares this data in one place.

Different users (Platform Admin, School Admin, Coach, Viewer) get different access through role-based access control.

**v1 scope:** rugby only, for a small pilot group of Gauteng schools (see [PRD](./PRD.md)).

**This document explains** how the system is built: its main parts, how they connect, and the key technical decisions behind them.

## 2. Architecture Drivers

The requirements that actually shape the system. Most FRs don't change the architecture; these do.

| ID | Driver | Comes from | Why it shapes the architecture |
|---|---|---|---|
| AD-1 | **Role-based, school-scoped permissions.** Four roles; staff can only change data for their own school. | FR-3, FR-4, FR-11, NFR-S2 | Every write must check *role + school*. See ADR-0003 and ADR-0004. |
| AD-2 | **Match lifecycle with controlled state changes.** Matches move through defined states; only certain roles can trigger certain transitions. Every change is logged. | FR-3, FR-4, FR-12, NFR-S3 | Needs a state machine enforced on the server, plus a change log table. |
| AD-3 | **Read-heavy traffic with Saturday spikes.** Far more people view than write; peaks on match mornings. | NFR-P2, NFR-A1 | Public pages should be cached/pre-rendered so the database isn't hit on every view. |
| AD-4 | **Low data usage on weak mobile networks.** | NFR-P1, NFR-D1, NFR-D2, NFR-X3 | Server-rendered pages, small JS bundles, compressed images, offline caching of viewed fixtures. |
| AD-5 | **Timely updates to followers.** Fixture changes and results must reach followers quickly; live scores later. | FR-8, FR-9 | Needs a notification mechanism now, and a real-time channel (later) that sends tiny updates. |
| AD-6 | **No learner personal data in v1.** | NFR-PR1 to NFR-PR3 | The data model deliberately has no player tables in v1. Keeps POPIA risk low. |

## 3. Constraints

Things we can't choose. They rule options out early.

| ID | Constraint | Impact |
|---|---|---|
| C-1 | **Budget ≈ R0** until the pilot proves value. | Free tiers only (Vercel, Supabase, etc.). Avoid services that charge early. |
| C-2 | **One developer, part-time** (full-time university student). | Fewest moving parts possible. Managed services over self-hosted. No microservices. |
| C-3 | **Deadline: start of the 2027 winter rugby season.** | ~4 months of build time. Favour tools already known. |
| C-4 | **Existing skills:** strong in Next.js, TypeScript, Tailwind, PostgreSQL; some NestJS/TypeORM; newer to production backend work. | Stay in the TypeScript/Postgres ecosystem. |
| C-5 | **Users on mobile data in South Africa**, often with weak signal at school fields. | Reinforces AD-4. |
| C-6 | **POPIA** applies to all personal data. | Reinforces AD-6; minimal user data. |

## 4. Roles & Permissions

There are four roles: **Platform Admin**, **School Admin**, **Coach** and **Viewer**. Staff can only change things for their own school, and a coach only for their own team.

The full table of who may do what is in [ADR-0004](./adr/0004-check-permissions-on-the-server.md). It is kept in one place, so two copies can never disagree.

The home school manages a fixture and confirms the scores. At a festival, the host school does. Both schools can report a wrong score, and a Platform Admin decides.

## 5. Match Lifecycle

A **fixture** is one school against another. It holds one or more **matches**, such as U14A or 1st XV. The status belongs to the match, because one match can be cancelled while the others go ahead.

"School Admin" below means the home school's, or the host school's at a festival. A Platform Admin can do every step too.

```mermaid
stateDiagram-v2
  [*] --> Scheduled: School Admin creates
  Scheduled --> Postponed: School Admin
  Postponed --> Scheduled: new date set
  Scheduled --> Cancelled: School Admin
  Postponed --> Cancelled: School Admin
  Scheduled --> Live: Coach / School Admin starts match
  Live --> Abandoned: weather, injury, etc.
  Live --> ResultPending: final whistle, score submitted
  Scheduled --> ResultPending: score entered after the match (no live tracking)
  ResultPending --> Final: School Admin confirms
  Final --> Final: Platform Admin correction (logged)
  Cancelled --> [*]
  Abandoned --> [*]
  Final --> [*]
```

| State | Meaning | Shown to viewers as |
|---|---|---|
| Scheduled | Date, time and venue set | Upcoming |
| Postponed | Will be played, new date TBC | Postponed |
| Cancelled | Will not be played | Cancelled |
| Live | Match in progress | LIVE (red) |
| Abandoned | Started but not finished | Abandoned |
| ResultPending | Score submitted, not yet confirmed | Result (unconfirmed) |
| Final | Score confirmed | Final result |

Every state change is written to the change log with *who, when, from-state, to-state* (NFR-S3).

## 6. System Context (C4 Level 1)

Who and what interacts with DerbyLog. No technology yet.

```mermaid
flowchart TB
  V["Viewer<br/>(parent, learner, old scholar)"]
  C["Coach"]
  SA["School Admin<br/>(head of sport)"]
  PA["Platform Admin"]

  DL["DerbyLog<br/>Fixtures, results and school pages<br/>for SA school rugby"]

  EM["Email service"]
  WA["WhatsApp / social media<br/>(link sharing)"]

  V -->|views fixtures & results, follows schools| DL
  C -->|updates live & final scores| DL
  SA -->|manages fixtures, coaches, confirms results| DL
  PA -->|manages schools & admins| DL
  DL -->|sends invites & notifications| EM
  V -->|shares fixture links| WA
```

## 7. Containers (C4 Level 2)

The deployable pieces. The decisions behind them are in the ADRs (section 12).

```mermaid
flowchart TB
  U["Users<br/>(mobile browser)"]

  subgraph Vercel
    WEB["Web App<br/>Next.js: server-rendered pages,<br/>cached public pages, PWA offline cache"]
    API["API<br/>Next.js Route Handlers / Server Actions:<br/>permission checks, match state machine"]
    CRON["Scheduled Jobs<br/>e.g. remind admins of missing results"]
  end

  subgraph Supabase
    AUTH["Auth<br/>accounts, sessions"]
    DB[("PostgreSQL<br/>15 tables, see the ERD")]
    ST["Storage<br/>badges, jerseys"]
    RT["Realtime<br/>(stretch, if ADR-0007 picks it)"]
  end

  EM["Email service<br/>(Resend or similar)"]
  MON["Monitoring<br/>Sentry + analytics"]

  U -->|HTTPS| WEB
  WEB --> API
  API --> AUTH
  API -->|Prisma| DB
  API --> ST
  CRON --> DB
  CRON --> EM
  API --> EM
  DB -.->|change events| RT
  RT -.->|tiny score updates| U
  WEB --> MON
  API --> MON
```

### Modules inside the app

The app is a **modular monolith**: one app that goes online together, with separate parts inside ([ADR-0002](./adr/0002-one-nextjs-web-app.md)).

```mermaid
flowchart TB
  P["Pages and API routes<br/>ask the modules, never touch the database"]

  subgraph Modules
    AU["auth<br/>users, roles, permission checks,<br/>change log"]
    SC["schools<br/>schools, teams, jerseys,<br/>follows"]
    FX["fixtures<br/>fixtures, matches, scores,<br/>festivals"]
  end

  DB[("One PostgreSQL database<br/>each module uses only its own tables")]

  P --> AU
  P --> SC
  P --> FX
  FX -->|asks| SC
  FX -->|asks| AU
  SC -->|asks| AU
  AU --> DB
  SC --> DB
  FX --> DB
```

1. Each module lives in `src/modules/<name>/` with its own logic, types, database queries (`queries.ts`), small functions (`utils.ts`), screen parts (`components/`) and tests (`tests/`). Pages in `src/app` only put these together.
2. Pages and API routes call a module's public functions. They never query the database directly.
3. A module never reads another module's tables. It asks that module instead.
4. To read data, a page calls the module function directly, with no API in between. To save data, a form calls a Server Action. We add API routes only when something outside the website needs our data, such as a phone app.

### What's *not* in this diagram (and why)

| Removed / deferred | Reason |
|---|---|
| Separate backend server (e.g. NestJS) | C-2: one developer. Next.js route handlers are enough for v1 traffic. See ADR-0002. |
| Redis cache (Upstash) | AD-3 can be met with Next.js page caching first. Add only if load tests (NFR-P2) fail or live scores need it. See ADR-0006. |
| Background job platform (Trigger.dev) | v1 only needs simple scheduled jobs; Vercel Cron covers it. No ADR yet. |
| NextAuth | Supabase already provides auth with the database. See ADR-0003. |

## 8. Key Scenarios

> To be completed (sequence diagrams).

## 9. Data Overview

![DerbyLog ERD](./diagrams/DerbyLog%20ERD.png)

To change it, open [DerbyLog ERD.drawio](./diagrams/DerbyLog%20ERD.drawio) in draw.io.

| Module | Tables in v1 |
|---|---|
| `auth` | `users`, `staff_roles`, `invites`, `change_log` |
| `schools` | `schools`, `sports`, `teams`, `jerseys`, `follows` |
| `fixtures` | `festivals`, `fixtures`, `matches`, `stat_types`, `match_stats`, `score_reports` |

Tables for players and for live scores from viewers are drawn in grey. They are not part of v1.

## 10. Deployment

| Environment | Where it runs | Database |
|---|---|---|
| Dev | My laptop, `localhost:3000` | Test database |
| Staging | Vercel, from the `dev` branch | Test database |
| Production | Vercel, from the `main` branch | Real database |

Each feature gets its own branch, made from `dev`, and goes back into `dev` with a pull request. When `dev` is tested, a pull request takes it into `main`. The automatic checks must pass before anything is merged: formatting, lint, types, and tests with at least 80% coverage of our modules and shared parts.

## 11. Cross-Cutting Concerns

| Concern | How we handle it |
|---|---|
| Login | Supabase Auth with Google, or email and password (ADR-0003) |
| Permissions | Checked on the server for every change, and refused by default (ADR-0004) |
| Database access | Prisma 7, only inside modules (ADR-0005) |
| Caching | Shared copies of public pages, refreshed as soon as something changes (ADR-0006) |
| Change log | Every fixture, score and role change saves who did it and when (NFR-S3) |
| Pictures | Files in Supabase Storage. The table only saves the path, such as `badges/queens-college.png` |
| Look and feel | Colours, fonts and corners in one place (`globals.css`), and shared parts for every page: `src/components/ui` comes from shadcn/ui, for the hard parts (ADR-0008), and `src/components/shared` is made by us |
| Keys and passwords | In `.env` files and the hosting settings, never in the repo (NFR-S5) |
| Errors | Sentry (NFR-A3). How the app handles errors is still to be written. |

## 12. Decisions (ADRs)

| ADR | Decision | Status |
|---|---|---|
| [0001](./adr/0001-record-decisions.md) | Write down our big decisions | Accepted |
| [0002](./adr/0002-one-nextjs-web-app.md) | One Next.js web app, a modular monolith | Accepted |
| [0003](./adr/0003-log-in-with-supabase-auth.md) | Log in with Supabase Auth | Accepted |
| [0004](./adr/0004-check-permissions-on-the-server.md) | Check permissions on the server | Accepted |
| [0005](./adr/0005-use-prisma-7.md) | Use Prisma 7 | Accepted |
| [0006](./adr/0006-cache-public-pages.md) | Cache public pages | Accepted |
| 0007 | Live updates: polling, SSE or Supabase Realtime | To do (stretch) |
| [0008](./adr/0008-use-shadcn-ui.md) | Use shadcn/ui for the hard screen parts | Accepted |

## 13. Risks & Open Questions

1. How many viewers must agree before a live score is confirmed? (needs its own ADR)
2. Do we need a parent's consent when a learner under 18 makes an account?
3. Do we keep a profile photo? The ERD has `photo_url`, but NFR-PR2 allows only a name, an email and followed schools.
4. Permission checks live in our own code, so a forgotten check is a real hole. Every action that saves something needs a test (ADR-0004).
