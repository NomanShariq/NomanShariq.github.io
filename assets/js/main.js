/* =============================================================
   Syed Noman Shariq — Portfolio behaviour
   - Preloader
   - Navigation and scroll state
   - Typewriter, reveal on scroll
   - Projects, repositories, languages and socials rendering
   ============================================================= */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- Preloader ---------------- */
  function initPreloader() {
    const preloader = $("#preloader");
    const bar = $("#preloaderBar");
    const percent = $("#preloaderPercent");
    if (!preloader) return;

    document.body.classList.add("is-loading");
    let progress = 0;
    let loaded = false;
    let finished = false;

    window.addEventListener("load", () => { loaded = true; });
    // Fail-safe: never keep the visitor waiting on a slow font or image.
    setTimeout(() => { loaded = true; }, 2600);

    const tick = () => {
      const cap = loaded ? 100 : 88;
      const step = prefersReduced ? 100 : Math.max(1.2, (cap - progress) * 0.16);
      progress = Math.min(cap, progress + step);
      if (bar) bar.style.width = progress.toFixed(0) + "%";
      if (percent) percent.textContent = Math.round(progress) + "%";

      if (progress >= 100 && !finished) {
        finished = true;
        setTimeout(() => {
          preloader.classList.add("is-done");
          document.body.classList.remove("is-loading");
          document.body.classList.add("is-ready");
          setTimeout(() => preloader.remove(), 700);
          startHeroMotion();
        }, 260);
        return;
      }
      requestAnimationFrame(tick);
    };

    if (prefersReduced) {
      if (bar) bar.style.width = "100%";
      if (percent) percent.textContent = "100%";
      finished = true;
      preloader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      setTimeout(() => preloader.remove(), 200);
      startHeroMotion();
      return;
    }

    requestAnimationFrame(tick);
  }

  /* ---------------- Typewriter ---------------- */
  function initTypewriter() {
    const el = $("#typewriterText");
    if (!el || prefersReduced) return;

    const phrases = ["Flutter App Developer", "Frontend Developer"];
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = false;

    const loop = () => {
      const phrase = phrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        el.textContent = phrase.slice(0, charIndex);
        if (charIndex >= phrase.length) {
          deleting = true;
          setTimeout(loop, 2100);
          return;
        }
        setTimeout(loop, 62);
      } else {
        charIndex -= 1;
        el.textContent = phrase.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(loop, 320);
          return;
        }
        setTimeout(loop, 32);
      }
    };

    setTimeout(loop, 2400);
  }

  /* ---------------- Reveal on scroll ---------------- */
  let revealObserver = null;

  function initReveal() {
    const items = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || prefersReduced) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("is-visible"), delay);
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
    }

    items.forEach((item) => revealObserver.observe(item));
  }

  function initBarAnimation() {
    const bars = $$("[data-bar]");
    if (!bars.length) return;

    if (!("IntersectionObserver" in window) || prefersReduced) {
      bars.forEach((bar) => { bar.style.width = bar.dataset.bar + "%"; });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const bar = entry.target;
          setTimeout(() => { bar.style.width = bar.dataset.bar + "%"; }, 120);
          observer.unobserve(bar);
        });
      },
      { threshold: 0.4 }
    );

    bars.forEach((bar) => observer.observe(bar));
  }

  /* ---------------- Navigation ---------------- */
  function initNav() {
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const links = $("#navLinks");
    const scrollBar = $("#scrollBar");
    const toTop = $(".to-top");

    const onScroll = () => {
      const y = window.scrollY;
      if (nav) nav.classList.toggle("is-scrolled", y > 20);
      if (toTop) toTop.classList.toggle("is-visible", y > 700);

      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollBar) scrollBar.style.width = (height > 0 ? (y / height) * 100 : 0) + "%";

      // Active section link
      const sections = $$("main section[id]");
      let current = "";
      sections.forEach((section) => {
        if (y >= section.offsetTop - 140) current = section.id;
      });
      $$("#navLinks a").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    if (toggle && links) {
      const close = () => {
        links.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      };

      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });

      $$("a", links).forEach((link) => link.addEventListener("click", close));
      window.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close();
      });
    }
  }

  /* ---------------- Cursor glow + tilt ---------------- */
  function initPointerEffects() {
    const glow = $("#cursorGlow");
    if (glow && window.matchMedia("(hover: hover)").matches && !prefersReduced) {
      window.addEventListener("mousemove", (event) => {
        glow.style.opacity = "1";
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      });
      window.addEventListener("mouseleave", () => { glow.style.opacity = "0"; });
    }

    if (!window.matchMedia("(hover: hover)").matches || prefersReduced) return;

    $$(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------------- Marquee ---------------- */
  function initMarquee() {
    const track = $("#marqueeTrack");
    if (!track) return;
    track.innerHTML += track.innerHTML;
  }

  function startHeroMotion() {
    // Reveal the first screen right after the loader goes away.
    $$(".hero .reveal").forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------------- Projects ---------------- */
  const categoryLabels = {
    "react-native": "React Native",
    flutter: "Flutter",
    python: "Python & Web"
  };

  function projectCard(project) {
    const demo = project.demo
      ? `<a class="project__btn project__btn--demo" href="${project.demo}" target="_blank" rel="noopener noreferrer">
           <span>Live Demo</span>
           <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
         </a>`
      : "";

    return `
      <article class="project">
        <div class="project__media${project.fit === "contain" ? " project__media--contain" : ""}">
          <span class="project__badge">${categoryLabels[project.category] || "Project"}</span>
          <img src="${project.image}" alt="${project.alt}" loading="lazy" decoding="async" />
        </div>
        <div class="project__body">
          <h3 class="project__title">
            <span>${project.title}</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
          </h3>
          <p class="project__desc">${project.description}</p>
          <div class="project__tags">
            ${project.tech.map((tech) => `<span class="chip">${tech}</span>`).join("")}
          </div>
          <div class="project__actions">
            <a class="project__btn" href="${project.source}" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.5-1.4-1.9-1.4-1.9-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2a4.6 4.6 0 0 1 1.2 3.2c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg>
              <span>Source Code</span>
            </a>
            ${demo}
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects(filter) {
    const grid = $("#projectGrid");
    if (!grid) return;
    const list = filter && filter !== "all"
      ? PROJECTS.filter((project) => project.category === filter)
      : PROJECTS;

    grid.innerHTML = list.length
      ? list.map(projectCard).join("")
      : '<p class="projects__empty">No projects in this category yet.</p>';
  }

  function initProjects() {
    const grid = $("#projectGrid");
    const filters = $("#projectFilters");
    if (!grid || typeof PROJECTS === "undefined") return;

    renderProjects("all");

    if (filters && typeof PROJECT_FILTERS !== "undefined") {
      filters.innerHTML = PROJECT_FILTERS.map(
        (filter, index) =>
          `<button class="filter${index === 0 ? " is-active" : ""}" type="button" role="tab"
             aria-selected="${index === 0}" data-filter="${filter.id}">${filter.label}</button>`
      ).join("");

      filters.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;
        $$(".filter", filters).forEach((item) => {
          item.classList.remove("is-active");
          item.setAttribute("aria-selected", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-selected", "true");
        renderProjects(button.dataset.filter);
      });
    }
  }

  /* ---------------- Current project ---------------- */
  function initCurrentProject() {
    const wrap = $("#currentProject");
    if (!wrap || typeof CURRENT_PROJECT === "undefined") return;
    const project = CURRENT_PROJECT;
    const check = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg>';

    wrap.innerHTML = `
      <div class="current__content">
        <span class="current__status"><span></span>${project.status}</span>
        <h3 class="current__title">${project.name}</h3>
        <p class="current__summary">${project.summary}</p>
        <div class="current__stack">
          ${project.stack.map((tech) => `<span class="chip">${tech}</span>`).join("")}
        </div>
        <div class="current__actions">
          <a class="btn btn--glass btn--sm" href="${project.source}" target="_blank" rel="noopener noreferrer">
            <span>Follow on GitHub</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
          </a>
        </div>
      </div>
      <div class="current__panel">
        <div class="current__panel-head">
          <span class="current__panel-title">Build checklist</span>
          <span class="current__panel-note">In progress</span>
        </div>
        <ul class="feature-list">
          ${project.features.map((feature) => `<li>${check}<span>${feature}</span></li>`).join("")}
        </ul>
      </div>
    `;
  }

  /* ---------------- GitHub section ---------------- */
  function initRepos() {
    const grid = $("#repoGrid");
    if (grid && typeof REPOS !== "undefined") {
      grid.innerHTML = REPOS.map(
        (repo) => `
        <a class="repo" href="https://github.com/${PROFILE.githubUser}/${repo.name}" target="_blank" rel="noopener noreferrer">
          <div class="repo__head">
            <span class="repo__name">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 5.5v15"/></svg>
              ${repo.name}
            </span>
            <span class="repo__stars">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.8-5.3-2.9-5.3 2.9 1.1-5.8L3.5 9.7l5.9-.8Z"/></svg>
              ${repo.stars}
            </span>
          </div>
          <p class="repo__desc">${repo.description}</p>
          <div class="repo__meta">
            <span class="repo__lang" style="--dot:${repo.color}"><i></i>${repo.language}</span>
            <span>Updated ${repo.updated}</span>
          </div>
        </a>`
      ).join("");
    }

    const langs = $("#languageList");
    if (langs && typeof LANGUAGES !== "undefined") {
      langs.innerHTML = LANGUAGES.map(
        (lang) => `
        <div class="lang" style="--dot:${lang.color}">
          <div class="lang__top">
            <span class="lang__name"><span class="lang__dot"></span>${lang.name}</span>
            <span class="lang__count">${lang.count} repos</span>
          </div>
          <div class="lang__bar"><span data-bar="${lang.percent}"></span></div>
        </div>`
      ).join("");
    }
  }

  /* ---------------- Socials ---------------- */
  const socialIcons = {
    github: "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.5-1.4-1.9-1.4-1.9-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2a4.6 4.6 0 0 1 1.2 3.2c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z",
    linkedin: "M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z",
    instagram: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.8 3.8 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.9 5.9 0 0 0 1.38 2.13 5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
    facebook: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z"
  };

  const socialBrands = {
    github: { brand: "#ffffff", soft: "rgba(255,255,255,.18)" },
    linkedin: { brand: "#4a9eff", soft: "rgba(74,158,255,.28)" },
    instagram: { brand: "#e1306c", soft: "rgba(225,48,108,.3)" },
    facebook: { brand: "#4a7dff", soft: "rgba(74,125,255,.28)" }
  };

  function initSocials() {
    const grid = $("#socialGrid");
    if (!grid || typeof SOCIALS === "undefined") return;

    grid.innerHTML = SOCIALS.map((social) => {
      const brand = socialBrands[social.icon] || socialBrands.github;
      const path = socialIcons[social.icon] || socialIcons.github;
      return `
        <a class="social-card reveal" href="${social.url}" target="_blank" rel="noopener noreferrer"
           style="--brand:${brand.brand};--brand-soft:${brand.soft}">
          <span class="social-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="${path}"/></svg>
          </span>
          <span class="social-card__arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M9 7h8v8"/></svg>
          </span>
          <div>
            <p class="social-card__name">${social.name}</p>
            <p class="social-card__handle">${social.handle}</p>
          </div>
        </a>
      `;
    }).join("");

    initReveal();
  }

  /* ---------------- Misc ---------------- */
  function initMisc() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initNav();
    initTypewriter();
    initMarquee();
    initProjects();
    initCurrentProject();
    initRepos();
    initSocials();
    initPointerEffects();
    initReveal();
    initBarAnimation();
    initMisc();
  });
})();
