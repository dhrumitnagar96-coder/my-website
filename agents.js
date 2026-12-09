/* "Agents building the page": a scripted animation over the finished page.
   Coloured cursors drag a selection box around each [data-l] element, then reveal it. */
(() => {
  const q = (s) => document.querySelector(s);
  const stage = q("#stage"), bar = q("#bar"), info = q("#info"), prog = q("#prog");
  const small = matchMedia("(max-width: 640px)").matches;
  const N = small ? 12 : 30;
  const TOTAL = small ? 36 : 50; // seconds at 1×
  const COLORS = ["#4aa8ff", "#ff7a85", "#7fe0c3", "#ffc861", "#b693ff", "#ff9bd2", "#8be36b", "#6fe3ff"];
  const MOVE = 0.5, DRAG = 0.55;

  let agents = [], tasks = [], run = null, speed = 1, touring = true, sound = false;
  const sfx = {};
  ["pop-small-in", "click-mouse-soft", "pop-large-in"].forEach((n) => (sfx[n] = new Audio(`assets/sfx/${n}.wav`)));
  let lastSound = 0;
  const play = (n, vol, force) => {
    if (!sound || (!force && performance.now() - lastSound < 110)) return;
    lastSound = performance.now();
    const a = sfx[n].cloneNode();
    a.volume = vol;
    a.play().catch(() => {});
  };

  // English / French (see i18n.js): keep the English text so a language switch can redo it
  const tr = (s) => (window.i18n ? i18n.tr(s) : s);
  let infoEn = "";
  const setInfo = (s) => { if (s !== infoEn) { infoEn = s; info.textContent = tr(s); } };
  const soundLabel = () => q("#sound").setAttribute("aria-label", tr(sound ? "Sound on" : "Sound off"));
  addEventListener("langchange", () => { info.textContent = tr(infoEn); soundLabel(); });

  const cursor = (c) => `<svg class="cur" viewBox="0 0 20 20"><path d="M2 2l16 6.5-7 2.2-2.6 7z" fill="${c}" stroke="#fff" stroke-width="1.2"/></svg>`;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rect = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, w: Math.min(r.width, innerWidth - r.left - 2), h: r.height };
  };

  function stop(finished) {
    if (run) cancelAnimationFrame(run);
    run = null;
    document.querySelectorAll(".nb").forEach((el) => el.classList.remove("nb"));
    document.documentElement.style.scrollBehavior = "";
    stage.innerHTML = "";
    if (!finished) bar.hidden = true;
  }

  function start() {
    stop(false);
    document.documentElement.style.scrollBehavior = "auto";
    scrollTo(0, 0);
    bar.hidden = false;
    q("#replay").hidden = true;
    q("#tour").hidden = false;
    touring = true;
    q("#tour").classList.add("on");
    setInfo("Scanning page…");
    prog.style.width = "0";

    const list = [...document.querySelectorAll("[data-l]")]
      .map((el) => ({ el, r: rect(el) }))
      .filter((t) => t.r.w > 2 && t.r.h > 2);
    list.sort((a, b) => a.r.y - b.r.y || a.r.x - b.r.x);
    list.forEach((t) => t.el.classList.add("nb"));
    tasks = list.map((t, i) => ({ ...t, at: 1.2 + (i / list.length) * (TOTAL - 3) }));
    // layout guides shown while the page is "scanned"
    const guides = [[innerWidth * 0.04, 0, 1, innerHeight], [innerWidth * 0.96, 0, 1, innerHeight], [0, 70, innerWidth, 1], [0, innerHeight * 0.5, innerWidth, 1], [0, innerHeight - 90, innerWidth, 1]].map(([x, y, w, h]) => {
      const g = document.createElement("i");
      g.className = "guide";
      g.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
      stage.append(g);
      return g;
    });
    agents = Array.from({ length: N }, (_, i) => {
      stage.insertAdjacentHTML("beforeend", cursor(COLORS[i % COLORS.length]));
      return { node: stage.lastElementChild, x: innerWidth / 2 + (Math.random() - 0.5) * 220, y: innerHeight / 2 + (Math.random() - 0.5) * 140, task: null, seed: Math.random() * 9 };
    });
    q("#dots").innerHTML = COLORS.slice(0, 5).map((c) => `<i style="background:${c}"></i>`).join("");

    let clock = 0, prev = performance.now(), done = 0, next = 0, real = 0;
    const frame = (now) => {
      const dt = Math.max(0, Math.min(0.1, (now - prev) / 1000));
      prev = now;
      real += dt;
      clock += dt * speed;
      if (clock > 1.2 && guides.length) guides.splice(0).forEach((g) => g.remove());

      // hand the next element to a free cursor
      while (next < tasks.length && tasks[next].at <= clock) {
        const free = agents.find((a) => !a.task);
        if (!free) break;
        const t = tasks[next++];
        t.r = rect(t.el); // the layout may have moved since the scan
        free.task = { t, t0: clock, fx: free.x, fy: free.y, box: null };
      }

      for (const a of agents) {
        const k = a.task;
        if (k) {
          const { r } = k.t, age = clock - k.t0;
          if (age < MOVE) {
            const e = ease(age / MOVE);
            a.x = k.fx + (r.x - k.fx) * e;
            a.y = k.fy + (r.y - k.fy) * e;
          } else {
            if (!k.box) {
              k.box = document.createElement("div");
              k.box.className = "box";
              k.box.innerHTML = `<b>${Math.round(r.w)} × ${Math.round(r.h)}</b>`;
              stage.append(k.box);
              play("click-mouse-soft", 0.25);
            }
            const e = ease(Math.min(1, (age - MOVE) / DRAG));
            a.x = r.x + r.w * e;
            a.y = r.y + r.h * e;
            k.box.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w * e}px;height:${r.h * e}px`;
            if (age >= MOVE + DRAG) {
              const el = k.t.el;
              el.classList.remove("nb");
              el.classList.add("built");
              setTimeout(() => el.classList.remove("built"), 600);
              k.box.remove();
              a.task = null;
              done++;
              play("pop-small-in", 0.3);
            }
          }
        } else {
          // idle cursors drift around the visible part of the page
          a.x += Math.sin(clock * 1.7 + a.seed) * 1.1;
          a.y += Math.cos(clock * 1.3 + a.seed * 2) * 0.9;
          const top = scrollY + 80, bottom = scrollY + innerHeight - 80;
          if (a.y < top) a.y += (top - a.y) * 0.06;
          if (a.y > bottom) a.y += (bottom - a.y) * 0.06;
          a.x = Math.max(10, Math.min(innerWidth - 30, a.x));
        }
        a.node.style.transform = `translate(${a.x}px, ${a.y}px)`;
        a.node.classList.toggle("idle", !a.task); // only cursors that are building show
      }

      // camera follows the building front
      if (touring && next > 0) {
        const t = tasks[Math.min(tasks.length - 1, next)];
        const goal = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, t.r.y - innerHeight * 0.6));
        // the fixed menu has page coordinates near the top; never scroll backwards for it
        if (goal > scrollY) scrollTo(0, scrollY + Math.ceil((goal - scrollY) * Math.min(1, dt * 2.2 * speed)));
      }

      setInfo(clock < 1.2 ? "Scanning page…" : `${N} agent${N > 1 ? "s" : ""} · ${done} / ${tasks.length} layers`);
      prog.style.width = (done / tasks.length) * 100 + "%";

      if (done >= tasks.length) {
        setInfo(`Rebuilt by ${N} agent${N > 1 ? "s" : ""} in ${real.toFixed(1)}s`);
        q("#replay").hidden = false;
        q("#tour").hidden = true;
        play("pop-large-in", 0.6, true);
        stop(true);
        return;
      }
      run = requestAnimationFrame(frame);
    };
    run = requestAnimationFrame(frame);
  }

  q("#close").addEventListener("click", () => stop(false));
  q("#replay").addEventListener("click", start);
  q("#watch").addEventListener("click", start);
  q("#reelPlay").addEventListener("click", start);
  q("#tour").addEventListener("click", (e) => { touring = !touring; e.target.classList.toggle("on", touring); });
  q("#speed").addEventListener("click", (e) => { speed = speed === 1 ? 2 : speed === 2 ? 4 : 1; e.target.textContent = speed + "×"; });
  q("#sound").addEventListener("click", (e) => { sound = !sound; e.target.textContent = sound ? "🔊" : "🔇"; soundLabel(); });
  // scrolling yourself takes the camera back
  const release = () => { if (run) { touring = false; q("#tour").classList.remove("on"); } };
  addEventListener("wheel", release, { passive: true });
  addEventListener("touchmove", release, { passive: true });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !bar.hidden) stop(false); });
  // jumping to a section from the menu ends the animation
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", () => stop(false)));

  // the page opens finished; the build tour only plays from "Watch it build" or the ▶ button
  // (add ?tour to the address to play it on load)
  const loaded = new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r)));
  Promise.race([Promise.all([document.fonts.ready, loaded]), new Promise((r) => setTimeout(r, 4000))]).then(() => {
    setTimeout(() => {
      q("#loader").classList.add("done");
      if (location.search.includes("tour") && !matchMedia("(prefers-reduced-motion: reduce)").matches) start();
    }, 500);
  });
})();
