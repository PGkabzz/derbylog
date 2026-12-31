# DerbyLog: Product Requirements Document (PRD)

| | |
|---|---|
| **Author** | Mutombo Kabau |
| **Version** | v0.5 (draft) |
| **Date** | 31 Dec 2026 |
| **Status** | In review |

---

## 1. Overview

DerbyLog (tagline: "School sport scores and stats") is a mobile-first web app where parents, learners, old scholars and school sports staff can find fixtures and results for South African high school rugby in one place. Version 1 focuses on fixtures, results and school pages for a small group of Gauteng schools, with live score updates as a stretch goal.

## 2. Problem Statement

South Africa has a huge school sports culture, but fixtures and results have no single home. Each school posts on its own mix of Facebook, Instagram, WhatsApp groups and outdated websites, often late or not at all.

For example, a parent who wants to know the kick-off time of their son's U15 match on Saturday may have to check the school's Facebook page, scroll through a parents' WhatsApp group and still end up phoning another parent. A parent who can't attend has no reliable way to follow the score. Sports departments re-send the same fixture list through several channels every week, and old scholars have no way to look back at their school's results history.

> **TODO:** add evidence, e.g. count how many channels 3 schools use to post results, or quotes from 5 parents.

## 3. Goals and Non-Goals

### Goals (v1)

- **G1:** A user can find any v1 school's upcoming fixtures and past results in under 30 seconds from opening the app.
- **G2:** School sports staff can publish the season's fixtures once, in one place, instead of re-posting across channels.
- **G3:** Results for v1 schools are available on the app within 24 hours of the match ending.
- **G4 (stretch):** Parents who can't attend a match can follow a live score.

### Non-Goals (v1)

- Player-level stats (tackles, possession, handling errors, etc.)
- Individual player profiles
- Score predictions (needs historical data first; revisit in v2)
- Sports other than rugby
- Club sport
- Schools outside the v1 pilot group
- App store apps (iOS/Android). v1 is a website that people can install on their phone ([ADR-0002](./adr/0002-one-nextjs-web-app.md))

## 4. Target Users / Personas

### Thandi, Parent
Mother of a boy who plays U15 rugby. Works Saturdays some weeks, so she often can't go to matches. Currently relies on a busy parents' WhatsApp group for kick-off times and scores, and frequently misses updates.

### Mr Dlamini, Head of Sport
Runs the sports department at a Gauteng high school. Plans transport, coaches and fields for the whole season. Spends hours every week re-sending fixture changes to parents across email, WhatsApp and Facebook, and still gets calls asking "what time is the game?"

### Sipho, Old Scholar
32-year-old who played for his school's 1st XV in 2011. Follows his old school's rugby every season and wants to compare this year's team with past results, but the school's website has no historical records.

## 5. User Stories

**Thandi (Parent)**
- **US-1:** As a parent, I want to see my child's upcoming fixtures so that I can plan my weekend.
- **US-2:** As a parent who can't attend, I want to see the final score of my child's match so that I know how they did.
- **US-3:** As a parent at a match, I want to share the live score so that other parents can follow along. *(stretch)*

**Mr Dlamini (Head of Sport)**
- **US-4:** As a head of sport, I want to load the season's fixtures once so that parents and staff can all see them in one place.
- **US-5:** As a head of sport, I want to update a fixture when it changes (time, venue, cancellation) so that everyone sees the change straight away.
- **US-6:** As a head of sport, I want to view all my school's fixtures for the year so that I can plan transport.

**Sipho (Old Scholar)**
- **US-7:** As an old scholar, I want to view my school's past results by season so that I can see how the team has performed over the years.
- **US-8:** As an old scholar, I want to see the head-to-head record against a rival school so that I can follow the rivalry.

## 6. Functional Requirements

| ID | Requirement | Priority | Stories |
|---|---|---|---|
| FR-1 | Users can follow one or more schools and see them on their home screen. | Must | US-1 |
| FR-2 | Users can view a school's upcoming and past fixtures, filtered by age group, opponent, date range and result (win/loss/draw). | Must | US-1, US-6, US-7 |
| FR-3 | Verified school staff can create, edit and cancel fixtures for their school. | Must | US-4, US-5 |
| FR-4 | Verified school staff can enter the final score of a fixture. | Must | US-2 |
| FR-5 | Users can view a school profile with its fixtures, results and season record. | Must | US-7 |
| FR-6 | Users can view the head-to-head record between two schools. | Should | US-8 |
| FR-7 | Users can save individual fixtures to a personal watchlist. | Should | US-1 |
| FR-8 | Users receive a notification when a followed school's fixture changes or a result is posted. | Should | US-1, US-5 |
| FR-9 | Users can follow a live score for a fixture in progress. | Could | US-3 |
| FR-10 | Users at a match can submit live score updates, which go through a verification rule (see §8). | Could | US-3 |
| FR-11 | There are four roles: Platform Admin, School Admin, Coach and Viewer. A Platform Admin can create schools and invite School Admins, and a School Admin can invite coaches for their own school. | Must | US-4 |
| FR-12 | Every match has one clear status: Scheduled, Postponed, Cancelled, Live, Abandoned, Result Pending or Final. Only the right roles can change it. | Must | US-1, US-2, US-5 |
| FR-13 | A school can host a festival. The host school manages every fixture in it. | Should | US-4, US-6 |
| FR-14 | An admin can choose the background of a school from a few previews, made from the school's own colours. The choice decides which colour is main, second and third. | Should | US-7 |

## 7. Non-Functional Requirements

### Performance

| ID | Requirement | Measured by |
|---|---|---|
| NFR-P1 | Fixtures, results and school pages reach LCP ≤ 2.5s and INP ≤ 200ms for 75% of page loads on a mid-range Android over throttled 4G (cold load). | Lighthouse in CI; Vercel Speed Insights in production |
| NFR-P2 | Read endpoints (fixtures, results, school profiles) respond in ≤ 300ms at p95 under 500 concurrent users. | k6 load test before each major release |

### Data Usage

| ID | Requirement | Measured by |
|---|---|---|
| NFR-D1 | The initial load of any public page transfers ≤ 500KB (compressed). | Chrome DevTools Network tab; bundle-size check in CI |
| NFR-D2 | A live score refresh transfers ≤ 10KB (only changed data, no full page reload). | Chrome DevTools Network tab |
| NFR-D3 | All images are served in WebP/AVIF and sized for the device. | Lighthouse "properly size images" audit passes |

### Security

| ID | Requirement | Measured by |
|---|---|---|
| NFR-S1 | All traffic is served over HTTPS only. | Deployment config; SSL Labs grade A |
| NFR-S2 | Only verified staff can create or edit fixtures and scores for their own school; all write endpoints check role and school ownership on the server. | Automated authorisation tests on every write endpoint |
| NFR-S3 | Every fixture and score change is logged with who made it and when. | Audit log table; test that each write creates a log entry |
| NFR-S4 | Login and score-submission endpoints are rate-limited (e.g. ≤ 10 requests/min per user). | Automated test that the 11th request is rejected |
| NFR-S5 | No secrets are committed to the repo. | Secret scanning enabled on GitHub |

### Privacy (POPIA)

| ID | Requirement | Measured by |
|---|---|---|
| NFR-PR1 | v1 stores no personal data about learners (names, photos, stats). | Data model review before release |
| NFR-PR2 | User account data is limited to name, email and followed schools. | Data model review |
| NFR-PR3 | A privacy policy is published, and users can delete their account and data. | Policy page live; account deletion tested end to end |

### Availability & Reliability

| ID | Requirement | Measured by |
|---|---|---|
| NFR-A1 | 99.5% uptime per month, and 99.9% on Saturdays during the rugby season (peak match day). | Uptime monitor (e.g. Better Stack / UptimeRobot) |
| NFR-A2 | Database is backed up daily, and a restore is tested once before launch. | Supabase backups; documented restore test |
| NFR-A3 | Production errors are captured and alerted. | Sentry |

### Accessibility & Compatibility

| ID | Requirement | Measured by |
|---|---|---|
| NFR-X1 | Meets WCAG 2.1 AA: text contrast ≥ 4.5:1 (including on glass cards), keyboard navigable, all images have alt text. | Lighthouse accessibility score ≥ 90; axe DevTools |
| NFR-X2 | Works on the latest 2 versions of Chrome, Safari, Samsung Internet and Firefox, on screens from 360px wide. | Manual test matrix before release |
| NFR-X3 | Users can still view previously loaded fixtures when offline or on weak signal. | Manual test with DevTools offline mode |

> **Design trade-off:** the glassmorphism design (`backdrop-filter: blur`) and large hero images put NFR-P1, NFR-D1 and NFR-X1 at risk on low-end devices. Expect fewer blur layers, compressed images, or a reduced-effects mode.

## 8. Data Strategy

**Source of truth for v1: verified school staff.**

- Each pilot school has at least one verified staff account (by invite only, FR-11).
- Staff load fixtures at the start of the season and enter final scores after matches.
- Historical results: to be sourced with permission only (see Open Questions).

**Live scores (stretch):** crowd-submitted by users at the match. A score from a viewer shows as "not confirmed" until enough other viewers agree, or a coach or School Admin confirms it ([ADR-0004](./adr/0004-check-permissions-on-the-server.md)). How many viewers must agree is still an open question.

**Privacy:** v1 stores no player personal data (names, photos, stats), which keeps the POPIA risk low. Learners under 18 may make an account, so POPIA's rules for children's personal information can still apply to their account data (see §12).

## 9. Success Metrics

Targets apply to the v1 pilot, measured by the end of the first winter rugby season.

| Type | Metric | Target | How measured |
|---|---|---|---|
| Adoption | Pilot schools with an active, verified staff account | 5 schools | Admin dashboard / database |
| Adoption | Registered users | 1,000 | Database |
| Engagement | Weekly active users during the season | 500 | Analytics (e.g. Vercel Analytics / PostHog) |
| Engagement | Fixture links shared (e.g. to WhatsApp) per week | 100 | Share-button event tracking |
| Data quality | Pilot fixtures with a final result posted within 24h | ≥ 80% | Compare fixture end time vs result entry time |
| Data quality | Fixtures loaded before the season starts | 100% of pilot schools' 1st team fixtures | Database |
| Retention | Users active in week 1 who are still active in week 6 | ≥ 40% | Analytics cohort report |
| Staff value | Pilot heads of sport who say it saves them time | ≥ 4 of 5 | Short survey at end of season |

> These are first-season baselines. Once real data exists, set v2 targets from it.

## 10. Risks and Assumptions

### Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Schools don't keep fixtures and results updated | App has no data, so users leave | Start with a few schools you have a contact at; make data entry under 1 minute |
| Cold start: no users means no reason for schools to join | Slow adoption | Pilot with a small group and seed fixtures manually |
| False or troll scores (live scoring) | Loss of trust | Verification rule (§8); live scores stay a stretch goal |
| Scraping third-party sites without permission | Legal/reputation issues | Only use data sources with permission |
| Solo developer during a university year | Delays | Strict MVP scope; non-goals enforced |

### Assumptions

- Heads of sport will use the app if it saves them time over WhatsApp/Facebook.
- Parents will open a shared link without needing to install anything.

## 11. Milestones

| Milestone | What's included | Target |
|---|---|---|
| M0: Planning | PRD, architecture doc + ADRs, ERD, repo and CI set up | December 2026 |
| M1: MVP build | FR-1 to FR-5 and FR-11 (Must haves), core NFRs | January to February 2027 |
| M2: Pilot onboarding | Recruit 5 schools, verify staff accounts, load season fixtures | March 2027 |
| M3: Live for winter rugby season | Public launch for pilot schools; Should haves (FR-6 to FR-8) if ready | Start of the 2027 winter rugby season |
| M4: Stretch | Live scores (FR-9, FR-10) if data quality targets are being met | Mid-season |
| M5: Review | Measure success metrics, survey staff, plan v2 | End of season |

> Dates are estimates and depend on the university workload.

## 12. Open Questions

1. Which schools are in the v1 pilot, and do we have a contact at each?
2. How many viewers must agree before a crowd-submitted live score is confirmed?
3. Where does historical data come from, and do we have permission to use it?
4. Do schools need to give formal approval before their fixtures are listed?
5. Is the name DerbyLog free as a South African trade mark and as a web address?
6. Is rugby-only the right v1 sport, or does the pilot group need hockey/netball too?
7. Do we need a parent's consent when a learner under 18 makes an account?
8. Do we keep a profile photo? The ERD has a field for it, but NFR-PR2 does not allow it.
9. Who chooses the school background (FR-14): only a Platform Admin, or also the School Admin? ADR-0004 lets a School Admin edit their own school page, but not the name or badge.
