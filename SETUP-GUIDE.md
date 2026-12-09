# Setup guide (short version)

The full illustrated guide is **SETUP-GUIDE.pdf**. The short version:

1. Preview: `python -m http.server 5500` inside this folder, open http://localhost:5500 (add `?still` to skip the animation).
2. Edit text in `index.html` (headline, about, contact) and the lists at the top of `main.js` (projects, wins, journey, milestones, tools).
3. Replace the files in `assets/`: `portrait.webp` (cut-out photo), `signature-sm.png`, `Your-Name-Resume.pdf` (and update its two links), `project-b.png`, `project-c.png`.
4. Colours: `--red` on the first line of `style.css`. Animation: the settings at the top of `agents.js`.
5. Publish: `npx vercel --prod`, or drag the folder onto app.netlify.com/drop. Remove the `noindex` line in `index.html` first.
6. Search every file for "Alex Morgan", "Your City", "Northwind", "you@example.com" and "your-username" so no sample detail stays.
