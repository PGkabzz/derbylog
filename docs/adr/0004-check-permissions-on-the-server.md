# ADR-0004: Check permissions on the server

Status: Accepted\
Date: 2026-12-27

## Context

Logging in proves who someone is. It does not say what they may do. A wrong score from the wrong person would make parents and schools stop trusting DerbyLog.

These facts shape the choice:

- There are four roles: Platform Admin, School Admin, Coach and Viewer.
- Staff may only change things for their own school.
- Hiding a button does not protect anything, because someone can send a request without using our screen.
- I am one developer and new to database security rules.
- A store app will use the same backend later (ADR-0002).

## Decision

Every change is checked **on the server, in our own code**, before anything is saved. The rules live in one place, in the `auth` module. The database is closed to everyone except our server.

Each check asks three questions:

1. Who are you?
2. What is your role?
3. Is this your school, and for a coach, your team?

If any answer is missing or wrong, the server says no. This is called **deny by default**.

### Who may do what

| Action | Platform Admin | School Admin | Coach | Viewer |
| --- | --- | --- | --- | --- |
| Look at fixtures, results and schools | Yes | Yes | Yes | Yes |
| Follow schools | Yes | Yes | Yes | Yes |
| Add or remove a school, change its name or badge | Yes | No | No | No |
| Edit a school’s page (information, contact details, sports) | Yes | Own school | No | No |
| Post school news (after v1) | Yes | Own school | No | No |
| Invite School Admins | Yes | No | No | No |
| Invite coaches | Yes | Own school | No | No |
| Add, change or cancel fixtures | Yes | Own school | No | No |
| Enter a score that counts straight away | Yes | Own school | Own team | No |
| Suggest a live score, or check someone else’s | Yes | Yes | Yes | Yes, when logged in |
| Confirm a final score | Yes | Own school | No | No |
| Correct a confirmed score | Yes | No | No | No |
| See the change log | Yes | Own school | No | No |

### Live scores from viewers

A coach is often too busy to enter scores, so a logged-in viewer at the match can suggest one.

1. A viewer’s score shows as **not confirmed**.
2. The system checks if it makes sense for that sport. Two tries in 20 seconds, for example, is flagged.
3. It becomes confirmed when enough other viewers agree, or when the coach or School Admin confirms it.
4. A coach’s score always wins over viewers’ scores.
5. After the match, the School Admin still confirms the final score.

This is part of the live scores stretch goal (FR-9 and FR-10). How many viewers must agree gets its own ADR before we build it.

### Matches between two schools

The home school manages the fixture and confirms the score. The away school can report a wrong score, and a Platform Admin decides.

At a festival, the host school manages every fixture and confirms the scores, even when it is not playing. Both schools in the match can report a wrong score.

### Extra protection

- **Closed database:** Row Level Security (RLS) is on for every table with no public rules, and Supabase’s public Data API is turned off.
- **Second step for admins:** Platform Admins and School Admins also enter a code from an authenticator app. Supabase includes this [for free](https://supabase.com/docs/guides/auth/auth-mfa/totp).
- **Safe invites:** an invite works once, only for the email address it was sent to, and expires after 7 days.
- No button makes a Platform Admin: that role is added by hand in the database, so a stolen account cannot create more of them.
- **Limits:** too many logins or score changes in a short time are blocked (NFR-S4).
- **Change log:** every fixture, score and role change saves who did it and when (NFR-S3).

## Options I looked at

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| Rules in our server code, database closed | Written in TypeScript, easy to read and test, and the store app can use the same rules | One forgotten check in our code is a real hole | Chosen |
| All rules inside the database (RLS) | The database itself says no, even when our code forgets | Rules are written in SQL, harder to test, and new to me | Maybe later for the most important tables |
| Only hide buttons on the screen | Very quick | Protects nothing | Never |

## Consequences

**Good**

- All the rules are in one place, so I can read and change them easily.
- With no public rules, [no data can be read through Supabase’s public API](https://supabase.com/docs/guides/database/postgres/row-level-security).
- If someone changes a score wrongly, the log shows who did it and what it was before.

**Bad**

- Our server connects with a role that [skips RLS](https://supabase.com/docs/guides/database/postgres/row-level-security). The closed database stops outsiders, but it does not catch a mistake in our own code.
- So every action that saves something needs tests. The most important one: a coach from School A tries to change School B’s score, and must be refused.
- School Admins must set up an authenticator app, and some will need help.
