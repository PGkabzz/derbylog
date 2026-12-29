# ADR-0002: Build DerbyLog as one Next.js web app

Status: Accepted\
Date: 2026-12-27

## Context

I must choose two things before I write code: website or phone app, and one codebase or a separate backend.

These facts limit the choice:

- I am one developer, working part-time, with a budget of about R0.
- The app must be live for the start of the 2027 winter rugby season.
- I am strong in Next.js, TypeScript and PostgreSQL. I know some NestJS.
- Parents will open fixture links from WhatsApp, often on weak signal. They should not have to install anything first.
- Many more people will read fixtures than change them, mostly on Saturdays.

## Decision

I will build v1 as one mobile-first website in Next.js. The pages and the backend live in one codebase and go online together. There is no separate NestJS server and no app store app in v1.

The website can also be installed on a phone from the browser, with its own icon and full screen. This is called a **Progressive Web App (PWA)**. We invite people to install it after they follow a school, and fixtures, results and school pages stay open to everyone without installing.

A store app for iPhone and Android comes after v1, mainly for better notifications. To make that easier, the important rules live in the modules, not in the screens. The store app gets its own ADR when we start it.

Inside that one app, I keep the code in separate parts, called modules. This style is called a **modular monolith**. v1 starts with three modules: `auth`, `schools` and `fixtures`.

Three rules keep the modules clean:

1. Each module lives in `src/modules/<name>/` with its own logic, types and database queries.
2. Pages and API routes call a module’s public functions. They never query the database directly.
3. A module never reads another module’s tables. It asks that module instead.

## Options I looked at

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| One Next.js web app | One codebase, one deploy, opens from a link, uses what I know best | Weaker phone features, and I must keep the modules tidy myself | Chosen |
| Next.js website + NestJS backend | Clear split, and a strong backend structure | Two apps to build, host, secure and fix | Too much work for one person in v1 |
| Expo phone app + NestJS backend | Best phone feel and notifications | Parents must install it, app stores must approve it, and it still needs a backend | Not for v1 |

## Consequences

**Good**

- I can build and fix the whole app alone.
- A shared fixture link opens straight in the browser.
- A phone app can come later and use the same backend, because [any client can call Next.js API routes](https://nextjs.org/docs/app/guides/backend-for-frontend). I would need to add API routes for it.

**Bad**

- On iPhone, a website can only send notifications after the user [adds it to the Home Screen](https://webkit.org/?p=13878). Email is the simpler way to reach followers in v1.
- If the app goes down, the pages and the backend go down together.
- Next.js says its backend is [not a full backend replacement](https://nextjs.org/docs/app/guides/backend-for-frontend). Long jobs and some live connections may need another service.
- Nothing forces me to follow the module rules, so I must check them in every pull request.

## When I would change my mind

I will write a new ADR if one of these happens:

- The app fails the speed test in the PRD (NFR-P2), even with cached pages.
- Pilot schools or parents need the store app sooner than planned.
- Another developer joins and we need to release the backend on its own.

## Not decided here

Login, permissions, database tools, caching and live scores each get their own ADR (0003 to 0007).
