# ADR-0006: Keep ready copies of public pages (caching)

Status: Accepted\
Date: 2026-12-27

## Context

Caching means keeping a ready-made copy, so we don’t ask the database the same question again and again.

These facts shape the choice:

- Many more people read fixtures than change them, and most of them come on Saturday mornings.
- Pages must stay fast with 500 people at once (NFR-P2).
- Signal at school fields is often weak, so pages already opened should still show (NFR-X3).
- A wrong kick-off time is worse than a slow page, so an old copy must not stay around.
- The budget is about R0.

## Decision

I will cache everything that is **the same for everyone**, and refresh the copy as soon as someone changes it. Anything personal is never put in the shared copy.

There are two places for copies:

1. **On our server**, with the cache that is built into Next.js. One copy serves everyone.
2. **On the phone**, in the installed app. It keeps the pages that person already opened, for weak signal.

| Information | Shared copy? | When it refreshes |
| --- | --- | --- |
| Fixtures | Yes | As soon as a fixture is added, changed or cancelled |
| Final scores | Yes | When the score is entered, confirmed or corrected |
| School information | Yes, whether you follow the school or not | When the school page is edited |
| Season record and head to head | Yes | When a final score is confirmed or corrected |
| Live scores | No | Decided in ADR-0007 |
| Schools you follow, your account, your alerts | Never | Always fetched for that person |

As a safety net, every shared copy is also refreshed at least once an hour, in case a refresh was missed.

When the phone has no signal and shows an old copy, it also says when that copy was last updated.

## Options I looked at

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| Next.js cache, plus a copy on the phone | Built in, free, nothing extra to run | I must remember to refresh the right copy after each change | Chosen |
| Redis, a separate cache database | Very fast, good for scores that change every few seconds | One more service to set up, pay for and watch | Later, if the speed test fails or live scores need it |
| No cache | Always the newest data | The database does the same work hundreds of times on a Saturday | No |
| Cache only for followers of a school | Sounds personal | The information is the same for everyone, so it means more work and slower pages for new visitors | No |

## Consequences

**Good**

- Busy pages open fast, and the database can rest.
- A changed kick-off time shows the next time someone loads the page.
- Parents can still see fixtures they opened before, even without signal.

**Bad**

- Someone who already has the page open may see the old time until the page loads again. Important changes should also send a notification.
- If I forget to refresh a copy after a change, people see old information for up to an hour. Each action that saves something needs a test for this.
- The Follow button and other personal parts must load separately from the shared page.

**How it works in Next.js:** each copy gets a label, for example `school-12`. When something changes, we tell Next.js to [throw away every copy with that label](https://nextjs.org/docs/app/getting-started/revalidating).
