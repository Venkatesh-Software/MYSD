# MYSD

Website of धाराशिव जिल्हा माहेश्वरी युवा संगठन (mysd.zenwebx.com). Full brief: `MYSD_PROMPT.md`.

## Run

```bash
npm install
npm run dev
```

`npm run build` makes the production site. `npm run typecheck` checks types.

## Content

Seed content is in `data/*.ts`. To use a Google Sheet, make one tab per template in `data/`
(`team_template.csv` is the members tab), publish each tab as CSV, and set the links from
`.env.example` in Vercel. The site picks up changes within about an hour.

1. A mobile number is used only when `ok_to_show_phone` is Y. Otherwise it never reaches a page.
   The published CSV link itself is readable by anyone who has it, so leave the number out of
   the sheet for people who said no.
2. Member rows need a filled `taluka` to appear in the taluka picker. A section named
   "... तालुका माहेश्वरी युवा संगठन" is a taluka team. "तालुका प्रतिनिधि" rows also show there.
3. Event `contactIds` are member names in small letters with underscores, for example `kunal_ladda`.
4. An event `place` may stay empty until the venue is confirmed. Seva icons: drop, heart, book, tree, cow, pin, team, calendar.
5. Photos go in `public/members/` and `public/gallery/`; the sheet holds only the file name.
6. Mark sample rows with Y in `isTest` (`is_test` in the members tab). The demo ribbon and `noindex` go away
   when no test rows remain and `termConfirmed` is Y.

If a sheet cannot be read during a build, seed data is used. If it fails on the live site,
the last good page stays up.

Never commit a filled team sheet. `.gitignore` blocks every CSV in `data/` except the templates.
