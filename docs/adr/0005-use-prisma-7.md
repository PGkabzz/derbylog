# ADR-0005: How our code talks to the database

Status: Accepted\
Date: 2026-12-27

## Context

The app is written in TypeScript, but the database speaks SQL. I need a tool that translates between them. This kind of tool is called an ORM (Object-Relational Mapper).

These facts shape the choice:

- The database is PostgreSQL on Supabase.
- Only our server talks to the database (ADR-0004).
- Every module has its own queries (ADR-0002).
- A score and its change log entry must be saved together, or not at all.
- I have not used any of these tools before, and the app must be live for the 2027 winter season.

## Decision

I will use **Prisma, version 7**.

- All tables are described in one file, `schema.prisma`.
- Every change to a table is saved as a migration, a small file that records what changed. Nobody changes tables by hand in Supabase.
- Only code inside a module may use Prisma. Pages and API routes ask the module.
- The project stays on version 7 until after the 2027 season.

## Options I looked at

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| Prisma 7 | Easy to read, lots of tutorials, and fixes [until June 2028](https://atlasgo.io/blog/2026/12/23/prisma-8-migrations) | I must upgrade to version 8 later | Chosen |
| Prisma 8 | The newest version, and stable for PostgreSQL | A [full rewrite](https://github.com/prisma/prisma) released in December 2026, so most tutorials don’t match it yet | After the season |
| Drizzle | Small, and close to normal SQL | Version 1.0 is [not final yet](https://fabwaseem.com/blog/drizzle-1-0-upgrade), and moving to it takes work | Good second choice |
| Supabase client | Quick to start | Uses the public Data API, which ADR-0004 turns off | No |

## Consequences

**Good**

- My editor warns me when I use a wrong table or column name.
- The table file reads almost like the ERD, so the drawing and the code stay close.
- Normal Prisma queries help protect against SQL injection.
- Prisma can save a score and its log entry together in one transaction.

**Bad**

- Moving to version 8 later is real work, because its commands and code are different.
- I must be careful to follow tutorials for version 7, not version 6 or 8.
- Supabase needs [two database addresses](https://supabase.com/docs/guides/database/prisma): one for the running app and one for migrations.
- Prisma hides the SQL. For a slow page, I must still look at the real query.
