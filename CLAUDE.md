# Knowsun LLC website (https://knowsun.com)

Knowsun LLC is a Michigan software company that Daniel Zhou started in Ann Arbor in 2011 for AI and machine-learning work. Today it makes and runs Mikipage.com, and a second product is in the works.

## What the page is for
1. **Users of our products find who's behind them.** Someone who follows "Mikipage is a product of Knowsun LLC" (or the same line on a future product) should quickly learn what the company is and come away trusting it: a real business that has been around for years and will keep supporting their data. Not a hobby project that could disappear on a whim.
2. **An open call for connections.** We want to meet people to build with, especially locally: Ann Arbor, Michigan, the Midwest. Being local is a differentiator, so make it stand out.

Consulting is a secondary offer. Keep it small on the page.

## Voice
- Present Knowsun as a **company**, not a "studio", because "company" signals permanence and accountability.
- Don't describe our products as "small". Mikipage is minimalist, not small in scope.
- Use facts that build trust: founded 2011, Ann Arbor, independent with no outside investors, and the founder's AWS and University of Michigan background.
- Be honest about the history: the company was mostly quiet from 2016 while Daniel was at AWS. Say "founded in 2011", not "since 2011" as a headline or anything implying 15 years of continuous work.
- The name comes from 智 (wisdom): 知 "know" written above 日 "sun".

## Site
- A single page (preferred), or at most 5 pages. Static and SEO-optimized, not a web app. Next.js static export, deployed to GitHub Pages on every push to master by `.github/workflows/deploy.yml`. The repo's Pages source must stay "GitHub Actions": branch deploy would publish the unbuilt master branch (a 404), and with both on they race and the last one wins.
- Pages from before the 2026 redesign are in `pre2026/`, condensed in `docs/old_index_ideas.md` and `docs/old_index.md`. The consulting-first version is tagged `2026-v1-consulting`.
- The current outline is in `docs/homepage.md`. Positioning decisions (company vs studio, headline, local) and open questions are in `docs/business.md`.
