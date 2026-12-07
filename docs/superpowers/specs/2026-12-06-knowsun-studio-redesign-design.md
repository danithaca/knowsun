# Knowsun studio redesign — design record (2026-12-06)

## Why
Mikipage.com's footer reads "Mikipage is a product of Knowsun LLC." A Mikipage user who looks up Knowsun should learn within one screen that Knowsun built Mikipage and who is behind it. The previous site (tag `2026-v1-consulting`) was a consulting pitch that never mentioned Mikipage and named the company "Knowsun Consulting LLC".

## Goals
- First screen says Knowsun is the studio behind Mikipage.
- Show the team (Daniel today).
- Say we are open to collaborating on new ventures.
- Keep small-business consulting, but as a secondary offer.
- Feel lively: real product video, portrait, custom icons, gentle motion.

## Non-goals / anti-goals
- Not a consulting sales page anymore (no objection handling, no pillars).
- No naming the next product; a quiet "in the works" teaser only.
- No invented testimonials, logos, or team members.

## Approaches
- Positioning: **product studio (picked)** / products + consulting equal / consulting-first with Mikipage in portfolio. Studio keeps the Mikipage message uncontested.
- Look: **warm light studio (picked)** / refreshed dark navy / light body with navy bands. Light matches Mikipage's UI and the painted portrait; dark read as a different company.

## Decided
- Single static page, Next.js static export, GitHub Pages.
- Sections: Nav, Hero, Mikipage, Next, Team, Work with us, Contact, Footer.
- Company name everywhere: "Knowsun LLC".
- Assets reused from project_miki: demo video + poster + captions, logo mark, founder portrait.
- Collaboration copy kept broad ("Not sure yet" on the audience); tune later.

## Left to the builder
Exact copy wording, typography details, icon drawings, spacing.

## Follow-up (other repo)
Link "Knowsun LLC" in Mikipage's landing footer (en/es/zh) to https://knowsun.com.

## Revision (2026-12-06, after Daniel's review)
- **Company, not studio.** "Studio" suggests a side project or an agency for hire. People trusting Mikipage with their notes need to see a lasting business, so the page now says "Michigan software company", founded 2011.
- **No "small".** The first headline ("We make small, useful software with AI.") undersold Mikipage, which is minimalist, not small in scope. New H1: "AI software from Ann Arbor, Michigan." (reworded a few times the same day; see `docs/business.md`). It covers what we do (AI software) and the local hook (Ann Arbor). "Since 2011" moved out of the headline into an honest short history in Team, since the company was mostly dormant 2016 to 2025 and has one product today.
- **Local stands out.** The hero subhead, the "Build something together" card (Ann Arbor, Detroit, Michigan, Midwest, coffee) and the metadata now lead with place.
- **Trust facts in Team:** a short dated history (2011, early startup and open-source work, quiet years at AWS, now products); independent with no outside investors (mirrors Mikipage's About page); name story 智 = 知 (know) over 日 (sun).
- The purpose of the page now lives in `CLAUDE.md`.
