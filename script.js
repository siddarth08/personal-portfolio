/* ==========================================================
   SIDDARTH JAIN — 3D PORTFOLIO · script.js
   ----------------------------------------------------------
   1. EDIT YOUR DETAILS in the PROFILE object below.
   2. Everything else (rendering, animation, form) is modular.
   ========================================================== */

"use strict";

/* ----------------------------------------------------------
   PROFILE — the only place you need to edit personal info.
   Empty strings / empty arrays are automatically hidden.
   ---------------------------------------------------------- */
const PROFILE = {
  name: "Siddarth Jain",
  role: "Web Developer",
  location: "Jaipur, Rajasthan",
  email: "siddarthpoddar7@gmail.com",
  phone: "8107970013",
  phoneCountryCode: "+91",

  tagline: "Building the web, one line of code at a time.",
  intro: "A passionate web developer crafting clean, responsive and interactive websites.",

  // Words that cycle in the hero: "I build ____"
  typedPhrases: [
    "responsive websites",
    "interactive interfaces",
    "clean HTML & CSS",
    "modern web experiences",
    "ideas with JavaScript",
  ],

  // Optional profile photo. Put your image at this path.
  // If the file is missing, a glowing initials placeholder is shown.
  photo: "",

  // Optional resume. Leave "" to hide the button.
  resume: "",

  // Skills: only categories that contain skills are shown.
  // `icon` must match a key in ICONS below.
  // Add `level: 0-100` ONLY if you want a progress bar (otherwise none is shown).
  skills: {
    "Frontend Development": [
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "js" },
    ],
    "Backend Development": [],
    "Programming Languages": [],
    "Database": [],
    "Development Tools": [],
  },

  // Education (hidden automatically if empty). Add `year` only if known.
  education: [
    {
      institution: "Global Institute of Technology",
      qualification: "B.Tech (Bachelor of Technology)",
      status: "Currently in 2nd Year",
      year: "",
      details: "Pursuing an engineering degree while building strong foundations in web development.",
    },
  ],

  // Experience. Leave empty for a fresher -> "My Learning Journey" is shown.
  // Example entry: { title: "", organization: "", duration: "", responsibilities: [], achievements: [] }
  experience: [],

  // Social links — only the ones you fill in are displayed.
  social: {
    github: "",
    linkedin: "",
    instagram: "",
  },

  // Optional: paste a Formspree / Web3Forms-style endpoint to send real emails.
  // Leave "" to use the mailto fallback.
  formEndpoint: "",
};

/* ----------------------------------------------------------
   Static content & icons
   ---------------------------------------------------------- */
const ABOUT_PARAGRAPHS = (p) => {
  const first = p.name.split(" ")[0];
  return [
    `Hi, I'm <strong>${p.name}</strong> — a <strong>${p.role.toLowerCase()}</strong> from <strong>${p.location}</strong>. ` +
      `I'm currently a B.Tech student, and the web is where my curiosity lives: every website I open makes me wonder how it was built, and every answer sends me back to my editor.`,
    `My toolkit is built on <strong>HTML, CSS and JavaScript</strong>. I love turning a blank file into something people can see, touch and use — ` +
      `structuring clean markup, styling it until it feels right, and bringing it to life with interaction and motion.`,
    `I learn by building. When I hit a problem, I break it into small pieces, experiment, read the docs, and iterate until it works — then I refactor until it's clean. ` +
      `That habit keeps me improving a little every single day.`,
    `My goal is to grow into a <strong>professional developer</strong> who creates fast, accessible and modern digital experiences, and to contribute to real-world work with a team that values learning. ` +
      `If that sounds like something you'd like to be part of, ${first} would love to talk.`,
  ];
};

const JOURNEY = [
  { title: "Curious by Nature", text: "My interest in web development started with a simple question — how do websites actually work? That curiosity still drives everything I learn." },
  { title: "Fundamentals First", text: "I'm focused on mastering HTML, CSS and JavaScript properly, because strong basics make every future framework and tool easier to pick up." },
  { title: "Learning by Building", text: "I practise by experimenting, breaking things and fixing them. Hands-on work is how concepts turn into real, lasting skills." },
  { title: "Ready for Real Challenges", text: "I'm eager to move from practice to practice that matters — solving real-world problems, collaborating with others and growing with every task." },
];

const SVG = (inner, attrs = 'viewBox="0 0 24 24"') => `<svg ${attrs} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  html: SVG(
    `<path fill="#e34f26" d="M3 2l1.8 20L12 24l7.2-2L21 2z"/><path fill="#ef6a3f" d="M12 4.2v17.6l5.6-1.6L19.1 4.2z"/><path fill="#fff" d="M7.4 7.2h9.4l-.2 2.2H9.7l.2 2.2h6.5l-.5 5.9-3.9 1.1-3.9-1.1-.2-2.8h2.3l.1 1.4 1.7.5 1.7-.5.2-2.3H7.8z"/>`
  ),
  css: SVG(
    `<path fill="#1572b6" d="M3 2l1.8 20L12 24l7.2-2L21 2z"/><path fill="#33a9dc" d="M12 4.2v17.6l5.6-1.6L19.1 4.2z"/><path fill="#fff" d="M16.6 8.4l.2-2.2H7.2l.5 5.6h6.9l-.3 3-2.3.7-2.3-.7-.1-1.6H7.4l.3 3.2 4.3 1.3 4.3-1.3.6-6.3H9.7l-.2-1.7z"/>`
  ),
  js: SVG(
    `<rect x="2" y="2" width="20" height="20" rx="2" fill="#f7df1e"/><path fill="#111" d="M12.9 17.7l1.6-1c.3.6.8 1.1 1.7 1.1.7 0 1.2-.3 1.2-.9 0-.7-.5-.9-1.3-1.3l-.5-.2c-1.3-.6-2.2-1.3-2.2-2.8 0-1.4 1.1-2.4 2.7-2.4 1.2 0 2 .4 2.6 1.5l-1.4.9c-.3-.6-.6-.8-1.2-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.2 1.2l.5.2c1.5.7 2.4 1.3 2.4 2.9 0 1.7-1.3 2.6-3.1 2.6-1.8 0-2.9-.9-3.5-2zM6.3 17.8c.3.5.6 1 1.3 1 .6 0 1.1-.2 1.1-1.3v-7h1.8v7.1c0 2.2-1.3 3.2-3.1 3.2-1.7 0-2.6-.9-3.1-2z"/>`
  ),
  generic: SVG(
    `<rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="#4db8ff" stroke-width="1.6"/><path d="M9 9l-3 3 3 3M15 9l3 3-3 3" fill="none" stroke="#4db8ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`
  ),
};

const UI_ICONS = {
  mail: '<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
};
const uiIcon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${UI_ICONS[name]}</svg>`;

/* ----------------------------------------------------------
   Helpers
   ---------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const env = {
  reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  finePointer: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  isMobile: () => window.innerWidth < 700,
};

const initials = (name) => name.split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).slice(0, 2).join("");
const hasText = (v) => typeof v === "string" && v.trim().length > 0;

/* ----------------------------------------------------------
   Module: Content renderer (fills page from PROFILE)
   ---------------------------------------------------------- */
const Content = {
  init() {
    this.bindText();
    this.heroName();
    this.about();
    this.skills();
    this.education();
    this.journey();
    this.contact();
    this.footer();
    document.title = `${PROFILE.name} | ${PROFILE.role}`;
  },

  bindText() {
    const map = {
      name: PROFILE.name,
      role: PROFILE.role,
      location: PROFILE.location,
      intro: PROFILE.intro,
      tagline: PROFILE.tagline,
      initials: initials(PROFILE.name),
    };
    $$("[data-bind]").forEach((el) => {
      const v = map[el.dataset.bind];
      if (hasText(v)) el.textContent = v;
      else el.closest("div, p, li")?.setAttribute("hidden", "");
    });
    const hello = $(".split-text");
    if (hello) hello.innerHTML = this.chars(hello.dataset.text, 0);
  },

  chars(text, delay = 0) {
    return [...text]
      .map((ch, i) => `<span class="char" style="--i:${i};--d:${delay}ms">${ch === " " ? "&nbsp;" : escapeHTML(ch)}</span>`)
      .join("");
  },

  heroName() {
    const el = $("#heroName");
    el.setAttribute("aria-label", PROFILE.name);
    let offset = 0;
    el.innerHTML = PROFILE.name
      .split(/\s+/)
      .map((word) => {
        const html = `<span class="word" aria-hidden="true">${[...word]
          .map((ch, i) => `<span class="char" style="--i:${i + offset};--d:350ms">${escapeHTML(ch)}</span>`)
          .join("")}</span>`;
        offset += word.length;
        return html;
      })
      .join("");
  },

  about() {
    $("#aboutBody").innerHTML = ABOUT_PARAGRAPHS(PROFILE)
      .map((t, i) => `<p class="reveal" style="--delay:${i * 90}ms">${t}</p>`)
      .join("");

    const img = $("#profileImg");
    if (hasText(PROFILE.photo)) {
      const probe = new Image();
      probe.onload = () => {
        img.src = PROFILE.photo;
        img.hidden = false;
        $("#profilePlaceholder").hidden = true;
      };
      probe.src = PROFILE.photo; // error => keep placeholder
    }

    const resume = $("#resumeBtn");
    if (hasText(PROFILE.resume)) {
      resume.href = PROFILE.resume;
      resume.hidden = false;
    }
  },

  skills() {
    const wrap = $("#skillsGrid");
    const groups = Object.entries(PROFILE.skills).filter(([, list]) => list.length);
    if (!groups.length) return $("#skills").setAttribute("hidden", "");

    wrap.innerHTML = groups
      .map(
        ([cat, list]) => `
      <div class="skill-group reveal">
        <h3 class="skill-group__title">${escapeHTML(cat)}</h3>
        <div class="skill-cards">
          ${list
            .map((s, i) => {
              const lvl = typeof s.level === "number" ? clamp(s.level, 0, 100) : null;
              return `
            <article class="skill-card glass tilt reveal" data-tilt="14" style="--delay:${i * 110}ms${lvl !== null ? `;--lvl:${lvl}%` : ""}">
              <div class="skill-card__icon">${ICONS[s.icon] || ICONS.generic}</div>
              <h4 class="skill-card__name">${escapeHTML(s.name)}</h4>
              ${lvl !== null ? `<div class="skill-card__level"><div class="skill-card__bar"><span></span></div></div>` : ""}
            </article>`;
            })
            .join("")}
        </div>
      </div>`
      )
      .join("");
  },

  education() {
    const list = PROFILE.education.filter((e) => hasText(e.institution) && hasText(e.qualification));
    if (!list.length) {
      $("#education").setAttribute("hidden", "");
      ["#navEducation", "#footerEducation"].forEach((s) => $(s)?.setAttribute("hidden", ""));
      return;
    }
    $("#timeline").innerHTML = list
      .map(
        (e, i) => `
      <div class="tl-item reveal" data-reveal="${i % 2 ? "right" : "left"}">
        <span class="tl-marker"></span>
        <div class="tl-card glass">
          ${hasText(e.status) || hasText(e.year) ? `<span class="tl-tag">${escapeHTML(hasText(e.year) ? e.year : e.status)}</span>` : ""}
          <h3>${escapeHTML(e.qualification)}</h3>
          <h4>${escapeHTML(e.institution)}</h4>
          ${hasText(e.details) ? `<p>${escapeHTML(e.details)}</p>` : ""}
        </div>
      </div>`
      )
      .join("");
  },

  journey() {
    const section = $("#journey");
    const jobs = PROFILE.experience.filter((x) => hasText(x.title));
    const grid = $("#journeyGrid");

    if (jobs.length) {
      // Real experience provided: switch to an experience section
      $(".eyebrow", section).textContent = "04 — Experience";
      $(".section__title", section).innerHTML = 'Work <span class="grad">Experience</span>';
      $(".section__sub", section).textContent = "Where I've worked and what I've delivered.";
      grid.innerHTML = jobs
        .map(
          (j, i) => `
        <article class="j-card glass reveal" style="--delay:${i * 100}ms">
          <div class="j-card__num">${String(i + 1).padStart(2, "0")}</div>
          <h3>${escapeHTML(j.title)}</h3>
          ${hasText(j.organization) || hasText(j.duration) ? `<p><strong>${escapeHTML([j.organization, j.duration].filter(hasText).join(" · "))}</strong></p>` : ""}
          ${(j.responsibilities || []).length ? `<p>${(j.responsibilities).map(escapeHTML).join(" • ")}</p>` : ""}
          ${(j.achievements || []).length ? `<p>${(j.achievements).map(escapeHTML).join(" • ")}</p>` : ""}
        </article>`
        )
        .join("");
      return;
    }

    grid.innerHTML = JOURNEY.map(
      (j, i) => `
      <article class="j-card glass tilt reveal" data-tilt="8" style="--delay:${i * 100}ms">
        <div class="j-card__num">${String(i + 1).padStart(2, "0")}</div>
        <h3>${escapeHTML(j.title)}</h3>
        <p>${escapeHTML(j.text)}</p>
      </article>`
    ).join("");
  },

  contact() {
    const items = [];
    if (hasText(PROFILE.email)) items.push({ icon: "mail", label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` });
    if (hasText(PROFILE.phone)) {
      const cc = PROFILE.phoneCountryCode || "";
      items.push({ icon: "phone", label: "Phone", value: `${cc} ${PROFILE.phone}`.trim(), href: `tel:${cc}${PROFILE.phone}` });
    }
    if (hasText(PROFILE.location)) items.push({ icon: "pin", label: "Location", value: PROFILE.location });

    $("#infoList").innerHTML = items
      .map((it) => {
        const inner = `
        <span class="info-item__icon">${uiIcon(it.icon)}</span>
        <span><small>${it.label}</small><span class="val">${escapeHTML(it.value)}</span></span>`;
        return it.href
          ? `<li><a class="info-item glass" href="${escapeHTML(it.href)}">${inner}</a></li>`
          : `<li><div class="info-item glass">${inner}</div></li>`;
      })
      .join("");

    const socialHTML = this.socialLinks();
    $("#socials").innerHTML = socialHTML;
    $("#footerSocials").innerHTML = socialHTML;
    if (!socialHTML) {
      $("#socials").setAttribute("hidden", "");
      $("#footerSocials").setAttribute("hidden", "");
    }
  },

  socialLinks() {
    const names = { github: "GitHub", linkedin: "LinkedIn", instagram: "Instagram" };
    return Object.entries(PROFILE.social)
      .filter(([, url]) => hasText(url))
      .map(([key, url]) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="${names[key] || key}">${uiIcon(key)}</a>`)
      .join("");
  },

  footer() {
    $("#year").textContent = new Date().getFullYear();
  },
};

/* ----------------------------------------------------------
   Module: Loader
   ---------------------------------------------------------- */
const Loader = {
  init() {
    document.body.classList.add("is-loading");
    const loader = $("#loader");
    const bar = $("#loaderBar");
    let progress = 0;
    const tick = setInterval(() => {
      progress = Math.min(progress + Math.random() * 18 + 6, 92);
      bar.style.width = progress + "%";
    }, 140);

    const finish = () => {
      clearInterval(tick);
      bar.style.width = "100%";
      setTimeout(() => {
        loader.classList.add("is-done");
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
        document.dispatchEvent(new Event("portfolio:ready"));
      }, env.reducedMotion ? 0 : 500);
    };

    const minTime = env.reducedMotion ? 0 : 1300;
    const start = performance.now();
    const go = () => setTimeout(finish, Math.max(0, minTime - (performance.now() - start)));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    setTimeout(finish, 6000); // safety net (e.g. slow font request)
  },
};

/* ----------------------------------------------------------
   Module: Navigation
   ---------------------------------------------------------- */
const Nav = {
  init() {
    this.nav = $("#nav");
    this.burger = $("#burger");
    this.links = $("#navLinks");
    this.items = $$(".nav__link");

    this.burger.addEventListener("click", () => this.toggle());
    this.items.forEach((a) => a.addEventListener("click", () => this.close()));
    $(".nav__cta-mobile a")?.addEventListener("click", () => this.close());
    document.addEventListener("keydown", (e) => e.key === "Escape" && this.close());

    window.addEventListener("scroll", () => this.nav.classList.toggle("is-scrolled", window.scrollY > 30), { passive: true });
    this.nav.classList.toggle("is-scrolled", window.scrollY > 30);

    this.spy();
    $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: env.reducedMotion ? "auto" : "smooth" }));
  },

  toggle() { this.burger.classList.contains("is-open") ? this.close() : this.open(); },
  open() {
    this.burger.classList.add("is-open");
    this.links.classList.add("is-open");
    this.burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  },
  close() {
    this.burger.classList.remove("is-open");
    this.links.classList.remove("is-open");
    this.burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  },

  spy() {
    const sections = $$("main section[id]").filter((s) => !s.hidden);
    const setActive = (id) =>
      this.items.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));

    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id;
      sections.forEach((s) => { if (s.offsetTop <= mid) current = s.id; });
      // "journey" has no nav item -> keep Education highlighted
      if (current === "journey") current = $("#education")?.hidden ? "skills" : "education";
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  },
};

/* ----------------------------------------------------------
   Module: Scroll reveal
   ---------------------------------------------------------- */
const Reveal = {
  init() {
    const els = $$(".reveal");
    if (env.reducedMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
  },
};

/* ----------------------------------------------------------
   Module: Typing effect
   ---------------------------------------------------------- */
const Typer = {
  init() {
    const el = $("#typed");
    const phrases = PROFILE.typedPhrases.filter(hasText);
    if (!el || !phrases.length) return;
    if (env.reducedMotion) { el.textContent = phrases[0]; return; }

    let p = 0, c = 0, deleting = false;
    const step = () => {
      const word = phrases[p];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      let delay = deleting ? 38 : 85;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }
      setTimeout(step, delay);
    };
    setTimeout(step, 900);
  },
};

/* ----------------------------------------------------------
   Module: Background particles (canvas, one shared rAF loop)
   ---------------------------------------------------------- */
const Particles = {
  init() {
    this.canvas = $("#bgCanvas");
    this.ctx = this.canvas.getContext("2d");
    this.mouse = { x: -9999, y: -9999 };
    this.running = true;
    this.resize();
    window.addEventListener("resize", () => this.resize());
    window.addEventListener("mousemove", (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; }, { passive: true });
    window.addEventListener("mouseleave", () => { this.mouse.x = this.mouse.y = -9999; });
    document.addEventListener("visibilitychange", () => {
      this.running = !document.hidden;
      if (this.running) requestAnimationFrame(() => this.frame());
    });
    if (env.reducedMotion) { this.draw(); return; }
    requestAnimationFrame(() => this.frame());
  },

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = this.w * dpr;
    this.canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const density = env.isMobile() ? 16000 : 11000;
    const count = clamp(Math.floor((this.w * this.h) / density), 28, 110);
    this.pts = Array.from({ length: count }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.5,
    }));
  },

  frame() {
    if (!this.running) return;
    this.update();
    this.draw();
    requestAnimationFrame(() => this.frame());
  },

  update() {
    for (const p of this.pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > this.w) p.vx *= -1;
      if (p.y < 0 || p.y > this.h) p.vy *= -1;
      const dx = p.x - this.mouse.x, dy = p.y - this.mouse.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 14000) { // gentle repel from the cursor
        const f = (1 - d2 / 14000) * 0.6;
        p.x += (dx / Math.sqrt(d2 || 1)) * f * 2;
        p.y += (dy / Math.sqrt(d2 || 1)) * f * 2;
      }
    }
  },

  draw() {
    const { ctx, pts } = this;
    ctx.clearRect(0, 0, this.w, this.h);
    const link = env.isMobile() ? 90 : 130;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(77,184,255,0.75)";
      ctx.shadowColor = "#00a3ff";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = dx * dx + dy * dy;
        if (d < link * link) {
          ctx.strokeStyle = `rgba(0,123,255,${(1 - Math.sqrt(d) / link) * 0.28})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
  },
};

/* ----------------------------------------------------------
   Module: Hero 3D scene — mouse-reactive, eased in rAF
   ---------------------------------------------------------- */
const Scene3D = {
  init() {
    this.el = $("#scene");
    this.inner = $("#sceneInner");
    if (!this.el || env.reducedMotion) return;
    this.target = { x: 0, y: 0 };
    this.cur = { x: 0, y: 0 };
    this.visible = true;

    new IntersectionObserver(([e]) => (this.visible = e.isIntersecting)).observe($("#home"));

    window.addEventListener("mousemove", (e) => {
      this.target.y = (e.clientX / window.innerWidth - 0.5) * 28;
      this.target.x = -(e.clientY / window.innerHeight - 0.5) * 22;
    }, { passive: true });

    // Touch devices: gentle device-tilt-free idle sway
    if (!env.finePointer) {
      const t0 = performance.now();
      const sway = () => {
        const t = (performance.now() - t0) / 1000;
        this.target.y = Math.sin(t * 0.6) * 14;
        this.target.x = Math.cos(t * 0.5) * 8;
        requestAnimationFrame(sway);
      };
      sway();
    }

    const loop = () => {
      if (this.visible) {
        this.cur.x = lerp(this.cur.x, this.target.x, 0.07);
        this.cur.y = lerp(this.cur.y, this.target.y, 0.07);
        this.inner.style.setProperty("--rx", this.cur.x.toFixed(2) + "deg");
        this.inner.style.setProperty("--ry", this.cur.y.toFixed(2) + "deg");
      }
      requestAnimationFrame(loop);
    };
    loop();
  },
};

/* ----------------------------------------------------------
   Module: Card tilt (3D) with glare position
   ---------------------------------------------------------- */
const Tilt = {
  init() {
    if (env.reducedMotion || !env.finePointer) return;
    $$(".tilt").forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 10;
      let raf = null;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max * 2}deg) translateZ(0)`;
          el.style.setProperty("--mx", px * 100 + "%");
          el.style.setProperty("--my", py * 100 + "%");
        });
      });
      el.addEventListener("mouseleave", () => {
        cancelAnimationFrame(raf);
        el.style.transform = "";
      });
    });
  },
};

/* ----------------------------------------------------------
   Module: Cursor, mouse light, magnetic buttons
   ---------------------------------------------------------- */
const Pointer = {
  init() {
    if (!env.finePointer || env.reducedMotion) return;
    document.body.classList.add("has-cursor");
    const dot = $("#cursorDot"), ring = $("#cursorRing"), light = $("#mouseLight");
    let mx = 0, my = 0, rx = 0, ry = 0, lx = 0, ly = 0;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      light.classList.add("is-on");
    }, { passive: true });
    document.addEventListener("mouseleave", () => light.classList.remove("is-on"));

    const loop = () => {
      rx = lerp(rx, mx, 0.18); ry = lerp(ry, my, 0.18);
      lx = lerp(lx, mx, 0.08); ly = lerp(ly, my, 0.08);
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      light.style.transform = `translate(${lx}px, ${ly}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    loop();

    const hoverSel = "a, button, input, textarea, .tilt";
    document.addEventListener("mouseover", (e) => ring.classList.toggle("is-hover", !!e.target.closest(hoverSel)));

    // Magnetic buttons
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.4;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
    });
  },
};

/* ----------------------------------------------------------
   Module: Contact form
   ---------------------------------------------------------- */
const ContactForm = {
  rules: {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name."),
    email: (v) => (!v.trim() ? "Email address is required." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid email address."),
    subject: (v) => (v.trim().length >= 3 ? "" : "Please add a subject."),
    message: (v) => (v.trim().length >= 10 ? "" : "Message should be at least 10 characters."),
  },

  init() {
    this.form = $("#contactForm");
    this.btn = $("#submitBtn");
    this.status = $("#formStatus");
    this.fields = Object.keys(this.rules);

    this.fields.forEach((id) => {
      const input = $("#" + id);
      input.addEventListener("blur", () => this.validate(id));
      input.addEventListener("input", () => $(".field", this.form) && input.closest(".field").classList.contains("has-error") && this.validate(id));
    });
    this.form.addEventListener("submit", (e) => this.submit(e));
  },

  validate(id) {
    const input = $("#" + id);
    const msg = this.rules[id](input.value);
    input.closest(".field").classList.toggle("has-error", !!msg);
    $("#" + id + "Error").textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  },

  setStatus(type, text) {
    this.status.className = "form__status" + (type ? " is-" + type : "");
    this.status.textContent = text;
  },

  async submit(e) {
    e.preventDefault();
    this.setStatus("", "");
    const results = this.fields.map((id) => this.validate(id));
    if (results.includes(false)) {
      this.setStatus("error", "Please fix the highlighted fields and try again.");
      $(".has-error input, .has-error textarea", this.form)?.focus();
      return;
    }

    const data = Object.fromEntries(this.fields.map((id) => [id, $("#" + id).value.trim()]));
    this.btn.classList.add("is-loading");
    $(".btn__label", this.btn).textContent = "Sending…";

    try {
      if (hasText(PROFILE.formEndpoint)) {
        const res = await fetch(PROFILE.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Request failed");
        this.setStatus("success", "Thank you! Your message was sent successfully.");
      } else {
        // No backend configured: be honest — open the visitor's email app, pre-filled.
        await new Promise((r) => setTimeout(r, 900));
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
        this.setStatus("success", "Your email app should now be open with the message ready — press Send there to deliver it. (This site has no server, so it can't send email by itself.)");
      }
      this.form.reset();
    } catch (err) {
      this.setStatus("error", `Something went wrong. Please email me directly at ${PROFILE.email}.`);
    } finally {
      this.btn.classList.remove("is-loading");
      $(".btn__label", this.btn).textContent = "Send Message";
    }
  },
};

/* ----------------------------------------------------------
   Boot
   ---------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  Content.init();
  Loader.init();
  Nav.init();
  Particles.init();
  Scene3D.init();
  Typer.init();
  Reveal.init();
  Tilt.init();
  Pointer.init();
  ContactForm.init();
});
