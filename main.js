/* Page content and everyday interactions. Edit the lists below to change content. */
const $ = (s) => document.querySelector(s);
const art = (a, b, label, id) => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#${id})"/><g fill="none" stroke="#fff" stroke-opacity=".28">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="250" cy="40" r="${24 + i * 24}"/>`).join("")}</g><text x="22" y="174" font-family="Anton,Impact" font-size="46" fill="#fff">${label}</text></svg>`;

// Everything below comes from Dhrumit's CV. French versions are in i18n.js.
const projects = [
  { t: "North Bridge Tech", c: "Business", y: "2026", art: art("#7a1f3d", "#161a33", "NBT", "g1"), d: "Paris-based digital solutions company: websites and e-commerce, apps, UI/UX, marketing, branding and cloud services for clients across global markets." },
  { t: "Client websites", c: "Web", y: "2020 – 2023", art: art("#0f5c63", "#121a30", "WEB", "g2"), d: "Freelance work building and maintaining client websites, translating business requirements into digital solutions." },
  { t: "Jucer: e-scooter UX/UI", c: "UX/UI", y: "Digital College", art: art("#3b2a86", "#10162e", "UX/UI", "g3"), d: "Analysed the usability pain points of e-scooter services in France and designed an interactive app prototype to improve usability and accessibility." },
  { t: "ReGreen: organic & local produce", c: "Business", y: "Digital College", art: art("#2f6b2a", "#121a1a", "REGREEN", "g4"), d: "Team business concept connecting customers with organic local produce and helping farmers move to sustainable farming. Praised by professors in project management, Agile and entrepreneurship." },
  { t: "Leonard Museum: growth hacking", c: "Marketing", y: "Digital College", art: art("#8a4b12", "#171422", "SWOT", "g5"), d: "SWOT and PESTEL analysis of the museum's digital presence, with growth-hacking recommendations to raise visibility and engagement." },
];
const wins = [
  ["Founded North Bridge Tech", "Digital solutions company in Paris", "2026"],
  ["A team of 6–10 people", "Serving clients across global markets", "North Bridge"],
  ["7 services under one roof", "Web, apps, UI/UX, marketing, branding, video, cloud", "Services"],
  ["6 industries served", "E-commerce, retail, food, education, fintech, services", "Clients"],
  ["1st place, IT Games Competition", "Recognition", "Award"],
  ["1st place, IT Debate Competition", "Recognition", "Award"],
];
const journey = [
  ["2026 – Now", "Founder & CEO", "North Bridge Tech · Paris", "Leads strategy and client delivery across web, app, design, marketing and cloud services."],
  ["2022 – Now", "Cashier & Store Manager", "G20 Supermarché", "Manages daily store operations, customer service, inventory coordination and team supervision."],
  ["2020 – 2023", "Web Developer", "Freelance", "Built and maintained client websites, translating business requirements into digital solutions."],
  ["Apr – Dec 2019", "Inventory Management Associate", "RGIS", "Supported inventory audits, stock verification and product counting to ensure accuracy."],
  ["2018 – 2020", "Digital strategy & UI/UX", "Digital College", "Digital marketing, UI/UX design, project management, Agile, WordPress, Big Data, mobile marketing and m-commerce."],
  ["2017 – 2018", "Project Manager", "DR Infotech", "Coordinated project activities, monitored timelines and supported team collaboration and delivery."],
  ["2014 – 2017", "Bachelor of Computer Applications", "A. M. Patel Institute of Computer Studies · Ganpat University", "Computer Applications degree (BCA)."],
];
const mini = [["1st place, IT Games Competition", "Award"], ["1st place, IT Debate Competition", "Award"], ["Foundation of User Experience (UX) Design", "Certification"], ["Python: Beginner to Advanced for Data Professionals", "Certification"]];
const tools = ["React.js", "Node.js", "JavaScript", "HTML5", "CSS3", "Python", "MySQL", "MongoDB", "WordPress", "Figma", "Adobe Creative Suite", "Git & GitHub", "AWS", "Microsoft Azure"];

$("#wins").innerHTML = wins.map(([t, s, y], i) => `<li data-l><i>${String(i + 1).padStart(2, "0")}</i><div><b>${t}</b><span>${s}</span></div><em>${y}</em></li>`).join("");
$("#time").innerHTML = journey.map(([y, t, p, d], i) => `<li class="${i ? "" : "open"}" data-l><button aria-expanded="${!i}"><time>${y}</time><div><b>${t}</b><span>${p}</span></div><i>+</i></button><p>${d}</p></li>`).join("");
$("#mini").innerHTML = mini.map(([t, s], i) => `<li data-l><i>0${i + 1}</i><div>${t}<span>${s}</span></div></li>`).join("");
$("#chips").innerHTML = tools.map((t) => `<span data-l>${t}</span>`).join("");
$("#time").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) b.setAttribute("aria-expanded", b.parentElement.classList.toggle("open"));
});

/* work: tabs, search, view all */
const tr = (s) => (window.i18n ? i18n.tr(s) : s); // English / French, see i18n.js
let tab = "All", query = "", showAll = false;
const tabs = ["All", "Business", "Web", "UX/UI", "Marketing"];
function drawCards() {
  const found = projects.filter((p) => (tab === "All" || p.c === tab) && (tr(p.t) + " " + tr(p.c) + " " + p.t + " " + p.c).toLowerCase().includes(query));
  const list = showAll || tab !== "All" || query ? found : found.slice(0, 3);
  $("#cards").innerHTML = list.map((p, i) => `<article class="card" tabindex="0" data-l><div class="card__art">${p.art}<small>${tr(p.c).toUpperCase()}</small></div><div class="card__meta"><em>0${i + 1}</em><div><b>${tr(p.t)}</b><span>${tr(p.c)} / ${p.y}</span></div><i>↗</i></div><p>${tr(p.d)} ${p.url ? `<a class="link" href="${p.url}" target="_blank" rel="noopener">${tr("Open ↗")}</a>` : ""}</p></article>`).join("") || `<p class="empty">${tr("Nothing matches that search.")}</p>`;
  if (window.i18n) i18n.apply($("#cards")); // image alt text
  $("#all").textContent = tr(showAll ? "Show less −" : `View all (${projects.length}) +`);
  $("#all").hidden = tab !== "All" || !!query;
  $("#tabs").querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.cat === tab));
}
const drawTabs = () => ($("#tabs").innerHTML = tabs.map((t) => `<button role="tab" data-cat="${t}" aria-selected="${t === tab}" data-l>${tr(t)}</button>`).join(""));
drawTabs();
$("#tabs").addEventListener("click", (e) => { if (e.target.matches("button")) { tab = e.target.dataset.cat; drawCards(); } });
$("#search").addEventListener("input", (e) => { query = e.target.value.toLowerCase().trim(); drawCards(); });
$("#all").addEventListener("click", () => { showAll = !showAll; drawCards(); });
const openCard = (e) => { const c = e.target.closest(".card"); if (c && !e.target.closest("a")) c.classList.toggle("open"); };
$("#cards").addEventListener("click", openCard);
$("#cards").addEventListener("keydown", (e) => { if (e.key === "Enter") openCard(e); });
drawCards();

/* before / after */
$("#compare input").addEventListener("input", (e) => $("#compare").style.setProperty("--x", e.target.value + "%"));

/* motion toggle */
$("#motion").addEventListener("click", (e) => {
  const off = document.body.classList.toggle("still");
  e.target.setAttribute("aria-pressed", off);
  document.documentElement.style.scrollBehavior = off ? "auto" : "";
  motionLabel();
});
const motionLabel = () => ($("#motion").textContent = tr(document.body.classList.contains("still") ? "Motion off" : "Motion on"));

/* language switch: redraw the parts this file writes */
addEventListener("langchange", () => { drawTabs(); drawCards(); motionLabel(); });

/* the contact line opens the visitor's mail app */
$("#ask").addEventListener("submit", (e) => {
  e.preventDefault();
  location.href = "mailto:dhrumitnagarbandhara@outlook.com?subject=Project&body=" + encodeURIComponent(e.target.msg.value);
});
