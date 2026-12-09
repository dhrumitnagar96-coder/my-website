# Agentic Portfolio template

A bold dark portfolio that **builds itself in front of the visitor**: dozens of coloured cursors
drag boxes around every part of the page and reveal it piece by piece. Plain HTML, CSS and
JavaScript. No install, no build step.

## Start in 30 seconds

    python -m http.server 5500

Open http://localhost:5500. (No Python? Run `npx serve .` instead.)
The site opens finished, with no build animation. Visitors can play it from "Watch it build" in the header or the ▶ button in Contact; add `?tour` to the address to play it on load.

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | Your headline, intro, about text, contact details, section titles |
| `main.js` | The lists: projects, results, journey, milestones, skills |
| `agents.js` | The build animation (number of cursors, length, colours) |
| `style.css` | Colours and fonts (variables on the first line) |
| `assets/` | Photo, signature, project images, résumé, sounds |
| `my-files/` | Put your own photo and résumé here before you start |

Read **SETUP-GUIDE.pdf** (or SETUP-GUIDE.md) for the full step-by-step guide, and
**PROMPT.md** if you want Claude to do the setup for you.

## Before you publish
- Replace every sample detail (the name "Alex Morgan", companies, numbers, links) with true ones.
- Delete the `<meta name="robots" content="noindex">` line in `index.html` so search engines can find you.
- Replace `assets/Your-Name-Resume.pdf` and update its two links.

## English / French

The EN / FR switch in the header is driven by `i18n.js`. The page is written in English; `i18n.js` maps each English line to its French version. When you change or add text, add the French line there too. Add `?lang=fr` to the address to open the French version directly.
