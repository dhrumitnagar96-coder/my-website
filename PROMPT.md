# Setup prompt for Claude

Open Claude Code inside this folder, put your photo and résumé in `my-files/`,
then paste everything inside the box below. Fill in your details first.

```
You are setting up my portfolio from this template (plain HTML, CSS and JavaScript, no build step).
Read README.md and SETUP-GUIDE.md first.

My files are in my-files/: a photo (cut-out or plain) and my resume PDF.

My details:
- Full name:
- Job title:
- City and country:
- Email:
- LinkedIn URL:
- GitHub URL:
- One or two sentences about me:
- Years of experience (a number):
- My 5 best results with numbers (e.g. "40% faster page loads"):
- 3 to 6 projects (title, category, year, one sentence, link):
- Jobs and education (title, place, years, one sentence):
- Main skills (up to 14):
- Brand colour (hex, or "keep the red"):

Do this:
1. Replace every sample name, company, project, number, link, date and city in index.html and main.js
   with my details. Do not invent anything. Leave a line out if I did not give the information.
2. Turn my photo into assets/portrait.webp (transparent background works best; if I only have a plain
   photo, keep it and tell me). Copy my resume to assets/ and update both links to it.
   Replace assets/signature-sm.png with my name in a handwriting font.
3. Change the footer year, page title and the strip of company/tech names in the Work section.
4. If I gave a brand colour, change --red in style.css (and the matching rgba(255,77,87,...) values).
5. Run it locally with: python -m http.server 5500, open http://localhost:5500 and check the build
   animation, the Work tabs and search, the before/after slider, the journey list and the mobile layout.
6. Show me what you wrote about me and list anything you were unsure about.
7. Only when I say so: remove the noindex line from index.html and help me publish it.
```
