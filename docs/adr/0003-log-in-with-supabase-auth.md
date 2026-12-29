# ADR-0003: Log in with Supabase Auth

Status: Accepted\
Date: 2026-12-27

## Context

DerbyLog needs to know who someone is in only two cases: when they follow a school, and when they work for one. I must choose the tool that handles this, and how people prove who they are.

These facts limit the choice:

- Anyone can look at fixtures, results and school pages without an account.
- Login must be easy for parents who may use the app once a week.
- The app is one Next.js website that people can install on their phone (ADR-0002).
- I am one developer with a budget of about R0.
- I may keep only a name, an email address and followed schools (PRD, NFR-PR2).

## Decision

I will use **Supabase Auth**. The login screen shows two choices in this order:

1. **Continue with Google:** the big main button.
2. **Use email and password:** for people without a Google account, or who prefer it.

**Continue with Apple** is added when we build the store app. Samsung is not offered.

| What someone wants to do | What they need |
| --- | --- |
| Look at fixtures, results and schools | Nothing |
| Follow a school | A free account |
| Get notifications | An account, and DerbyLog installed on the phone |
| Add fixtures or scores | An account that has been approved for that school |

Staff log in the same way as parents. Logging in only proves who you are. What you may do depends on your role, and roles are saved in our own database.

Nobody can give themselves a staff role. School staff get in by invite only:

1. A Platform Admin (me, or someone I trust with that role) invites a School Admin.
2. The School Admin invites the coaches of their own school.

The person logs in with the invited email address, which must be confirmed, and taps Accept or Decline inside the app. A Platform Admin is never invited: I add that role by hand in the database.

Learners under 18 may make an account.

## Options I looked at

**The tool**

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| Supabase Auth | Comes with the database I plan to use, and [50,000 monthly users are free](https://supabase.com/pricing) | Ties me closer to Supabase | Chosen |
| NextAuth (Auth.js) | Well known in Next.js | Its own team now [sends new projects to Better Auth](https://better-auth.com/blog/authjs-joins-better-auth) | No |
| Better Auth | Modern, and I keep full control | More for me to set up and keep safe | Good backup |

**The way to log in**

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| Google button | One or two taps, nothing new to remember | Must be tested inside the installed iPhone app | Main choice |
| Email and password | Everyone knows it, works without Google | People forget it, so I must build sign-up and reset pages | Second choice |
| Apple button | Easy for iPhone users | Needs Apple’s developer programme at [99 USD a year](https://developer.apple.com/programs/enroll/?product=WM), and a [new secret key every 6 months](https://supabase.com/docs/guides/auth/social-login/auth-apple) | With the store app |
| Samsung button | Familiar to Samsung users | [Not on Supabase’s list](https://supabase.com/docs/guides/auth/social-login), and I found no public Samsung login for normal websites | No |
| Six-digit code by email | No password at all | The person must open their email every time they log in | Not now |

## Consequences

**Good**

- Most people can log in with Google in a few seconds.
- Nobody is locked out because they don’t use Google.
- Supabase stores the passwords safely, so I never handle them in my own tables.
- Parents and staff use one login page.

**Bad**

- Passwords mean more pages to build: sign up, confirm email, forgot password and new password.
- Supabase’s own email service is [only for testing](https://supabase.com/docs/guides/auth/auth-smtp). I need a service such as Resend to send the confirm and reset emails. Its free plan sends [100 emails a day](https://resend.com/pricing).
- People reuse passwords, so a coach’s password could leak from another website. The change log (NFR-S3) helps me find and fix bad scores.
- On iPhone, the installed app and Safari don’t share a login. Someone who followed a school in Safari must log in once more after installing.
- When the store app offers Google, Apple [expects a private option such as Sign in with Apple too](https://workos.com/blog/apple-app-store-authentication-sign-in-with-apple-2025).

## Not decided here

How the app checks what each role may do is ADR-0004.
