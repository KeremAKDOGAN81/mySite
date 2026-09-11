const PROJECT_I18N = {
  tr: {
    backProjects: "← Projelere dön",
    homeLink: "Ana sayfa",
    navProjects: "Projeler",
    navContact: "İletişim",
    loading: "Yükleniyor...",
    notFound: "Proje bulunamadı.",
    context: "Arka plan",
    why: "Neden yaptık?",
    built: "Ne yaptık?",
    audience: "Kimler için?",
    role: "Benim rolüm",
    problem: "Problem",
    solution: "Çözüm",
    result: "Sonuç",
    learnings: "Öğrendiklerim",
    features: "Özellikler",
    gallery: "Ekran görüntüleri",
    github: "GitHub",
    live: "Canlı site",
    statusLive: "Canlı",
    statusDemo: "Demo",
    statusGithub: "GitHub only",
    langAria: "Switch to English",
    screenshot: "ekran görüntüsü",
  },
  en: {
    backProjects: "← Back to projects",
    homeLink: "Home",
    navProjects: "Projects",
    navContact: "Contact",
    loading: "Loading...",
    notFound: "Project not found.",
    context: "Background",
    why: "Why we built it",
    built: "What we built",
    audience: "Who it's for",
    role: "My role",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    learnings: "What I learned",
    features: "Features",
    gallery: "Screenshots",
    github: "GitHub",
    live: "Live site",
    statusLive: "Live",
    statusDemo: "Demo",
    statusGithub: "GitHub only",
    langAria: "Türkçeye geç",
    screenshot: "screenshot",
  },
};

let lang = localStorage.getItem("akdogan-lang") === "en" ? "en" : "tr";

function pt(key) {
  return PROJECT_I18N[lang][key] || PROJECT_I18N.tr[key] || key;
}

function statusLabel(status) {
  if (status === "live") return pt("statusLive");
  if (status === "demo") return pt("statusDemo");
  return pt("statusGithub");
}

function getParam() {
  return new URLSearchParams(window.location.search).get("p");
}

function applyLangUi() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = pt(el.dataset.i18n);
  });
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.setAttribute("aria-label", pt("langAria"));
  document.querySelectorAll(".lang-toggle [data-lang]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.lang === lang);
  });
}

function galleryCaption(name, src, title) {
  const file = src.split("/").pop() || "";
  const scadaLabels = {
    "dashboard.png": lang === "en" ? "Main dashboard" : "Ana panel",
    "kpi.png": lang === "en" ? "Live KPI cards" : "Canlı KPI kartları",
    "chart.png": lang === "en" ? "Trend chart" : "Trend grafiği",
    "monitor.png": lang === "en" ? "Monitoring & export" : "İzleme & rapor",
    "groups.png": lang === "en" ? "Address groups" : "Adres grupları",
    "plc.png": lang === "en" ? "PLC settings" : "PLC ayarları",
    "alarms.png": lang === "en" ? "Alarm rules" : "Alarm kuralları",
    "signals.png": lang === "en" ? "Signal scaling" : "Sinyal ölçekleme",
  };
  if (name === "Akdogan-SCADA" && scadaLabels[file]) return scadaLabels[file];
  const unimanLabels = {
    "home.jpg": lang === "en" ? "Home — today's classes" : "Ana sayfa — günün dersleri",
    "schedule.jpg": lang === "en" ? "Schedule — day view" : "Program — gün görünümü",
    "schedule-week.jpg": lang === "en" ? "Schedule — week view" : "Program — hafta görünümü",
    "calc-final.jpg": lang === "en" ? "Calc — required final" : "Hesap — final hedefi",
    "calc-agno.jpg": lang === "en" ? "Calc — GPA (AGNO)" : "Hesap — AGNO",
    "notes.jpg": lang === "en" ? "Notes" : "Notlar",
    "reminders.jpg": lang === "en" ? "Exam / homework reminders" : "Sınav / ödev hatırlatması",
    "attendance.jpg": lang === "en" ? "Attendance tracking" : "Devamsızlık takibi",
  };
  if (name === "UniMan" && unimanLabels[file]) return unimanLabels[file];
  const tmmtLabels = {
    "dashboard.png": lang === "en" ? "Main dashboard" : "Ana panel",
    "stations.png": lang === "en" ? "Assembly line stations" : "Montaj hattı istasyonları",
    "oee-spc.png": lang === "en" ? "OEE & SPC analytics" : "OEE & SPC analitiği",
    "kaizen.png": lang === "en" ? "Kaizen & quality records" : "Kaizen & kalite kaydı",
  };
  if (name === "TMMT-Assembly-Monitor" && tmmtLabels[file]) return tmmtLabels[file];
  return title;
}

function renderShotButton(src, caption, alt, hero = false) {
  const mediaClass = hero ? "shot-media shot-media--hero" : "shot-media";
  const safeCaption = caption.replace(/"/g, "&quot;");
  return `
    <button type="button" class="shot-open" data-lightbox-src="${src}" data-lightbox-caption="${safeCaption}" aria-label="${safeCaption}">
      <span class="${mediaClass}"><img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy"></span>
    </button>
  `;
}

function setMetaTag(name, content, isProperty = false) {
  if (!content) return;
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function updateProjectMeta(name, meta, title, overview) {
  const image = meta.image?.startsWith("http") ? meta.image : `${SITE_URL}/${meta.image}`;
  const pageUrl = `${SITE_URL}/project.html?p=${encodeURIComponent(name)}`;

  document.title = `${title} — Kerem Akdoğan`;
  setMetaTag("description", overview);
  setMetaTag("og:title", `${title} — Kerem Akdoğan`, true);
  setMetaTag("og:description", overview, true);
  setMetaTag("og:type", "article", true);
  setMetaTag("og:url", pageUrl, true);
  setMetaTag("og:image", image, true);
  setMetaTag("twitter:card", "summary_large_image");
  setMetaTag("twitter:title", `${title} — Kerem Akdoğan`);
  setMetaTag("twitter:description", overview);
  setMetaTag("twitter:image", image);
}

const SITE_URL = "http://akdogankerem.somee.com";

function renderSection(title, body, extraClass = "") {
  if (!body) return "";
  return `
    <section class="project-section reveal ${extraClass}">
      <h2 class="project-section-title">${title}</h2>
      <p class="project-section-body">${body}</p>
    </section>
  `;
}

function renderProject(name) {
  const root = document.getElementById("project-root");
  const meta = PROJECT_META[name];
  if (!root || !meta) {
    if (root) root.innerHTML = `<p class="project-loading">${pt("notFound")}</p>`;
    return;
  }

  const title = meta.title;
  const overview = getProjectField(name, "overview", lang);
  const context = getProjectField(name, "context", lang);
  const why = getProjectField(name, "why", lang);
  const built = getProjectField(name, "built", lang);
  const audience = getProjectField(name, "audience", lang);
  const role = getProjectField(name, "role", lang);
  const problem = getProjectField(name, "problem", lang);
  const solution = getProjectField(name, "solution", lang);
  const result = getProjectField(name, "result", lang);
  const learnings = getProjectField(name, "learnings", lang);
  const features = getProjectFeatures(name, lang);
  const audienceItems = getProjectList(name, "audienceItems", lang);
  const gallery = meta.gallery?.length ? meta.gallery : [meta.image];
  const githubUrl = `https://github.com/KeremAKDOGAN81/${githubRepoName(name)}`;
  const liveText = lang === "en" ? meta.liveLabelEn || pt("live") : meta.liveLabel || pt("live");
  const liveBtn = meta.live
    ? `<a href="${meta.live}" class="btn-outline magnetic" target="_blank" rel="noopener noreferrer">${liveText}</a>`
    : "";

  updateProjectMeta(name, meta, title, overview);

  root.innerHTML = `
    <article class="project-detail-inner theme-${meta.theme}${meta.device === "phone" ? " is-phone" : ""}">
      <header class="project-hero reveal">
        <p class="now-kicker">${statusLabel(meta.status)}</p>
        <h1 class="project-detail-title">${title}</h1>
        <p class="project-detail-lead">${overview}</p>
        <div class="project-detail-tags">
          ${meta.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
        <div class="project-detail-actions">
          <a href="${githubUrl}" class="btn-outline magnetic" target="_blank" rel="noopener noreferrer">${pt("github")}</a>
          ${liveBtn}
        </div>
      </header>

      <figure class="project-detail-shot${meta.device === "phone" ? " project-detail-shot--phone" : ""} reveal">
        ${renderShotButton(meta.image, galleryCaption(name, meta.image, title), `${title} ${pt("screenshot")}`, true)}
      </figure>

      ${renderSection(pt("context"), context)}
      ${renderSection(pt("why"), why)}
      ${renderSection(pt("built"), built)}

      <div class="project-detail-grid project-detail-grid--story">
        <ol class="case-steps">
          <li class="reveal reveal-left">
            <span>01</span>
            <div><strong>${pt("problem")}</strong><p>${problem}</p></div>
          </li>
          <li class="reveal reveal-left">
            <span>02</span>
            <div><strong>${pt("solution")}</strong><p>${solution}</p></div>
          </li>
          <li class="reveal reveal-left">
            <span>03</span>
            <div><strong>${pt("result")}</strong><p>${result}</p></div>
          </li>
        </ol>

        <aside class="project-detail-side reveal">
          <div class="project-side-block">
            <h2>${pt("role")}</h2>
            <p>${role}</p>
          </div>
          <div class="project-side-block">
            <h2>${pt("features")}</h2>
            <ul class="project-feature-list">
              ${features.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        </aside>
      </div>

      <section class="project-section project-section--audience reveal">
        <h2 class="project-section-title">${pt("audience")}</h2>
        <p class="project-section-body">${audience}</p>
        <ul class="project-audience-list">
          ${audienceItems.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      ${renderSection(pt("learnings"), learnings, "project-section--learnings")}

      ${
        gallery.length > 1
          ? `<section class="project-gallery reveal">
              <h2>${pt("gallery")}</h2>
              <p class="project-gallery-hint">${lang === "en" ? "Click to enlarge." : "Büyütmek için tıkla."}</p>
              <div class="project-gallery-grid">
                ${gallery
                  .map((src) => {
                    const caption = galleryCaption(name, src, title);
                    return `<figure class="project-gallery-item">${renderShotButton(src, caption, caption)}<figcaption>${caption}</figcaption></figure>`;
                  })
                  .join("")}
              </div>
            </section>`
          : ""
      }
    </article>
  `;

  observeReveal(root.querySelectorAll(".reveal"));
}

function observeReveal(elements) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  elements.forEach((el) => observer.observe(el));
}

function initCursor() {
  const cursor = document.getElementById("cursor");
  if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    cursor?.remove();
    return;
  }

  document.body.classList.add("has-custom-cursor");
  const dot = cursor.querySelector(".cursor-dot");
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const eye = { x: mouse.x, y: mouse.y };
  const pupil = { x: 62, y: 50 };
  const look = { x: 62, y: 50 };
  let last = { x: mouse.x, y: mouse.y };
  let scale = 1;
  let targetScale = 1;

  document.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    cursor.classList.add("is-visible");
    const vx = event.clientX - last.x;
    const vy = event.clientY - last.y;
    const speed = Math.hypot(vx, vy);
    last.x = event.clientX;
    last.y = event.clientY;
    if (speed > 0.4) {
      look.x = 50 + (vx / speed) * 16;
      look.y = 50 + (vy / speed) * 16;
    } else {
      look.x = 62;
      look.y = 50;
    }
  });

  document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
  document.addEventListener("mousedown", () => { targetScale = 0.82; });
  document.addEventListener("mouseup", () => { targetScale = 1; });
  document.addEventListener("mouseover", (event) => {
    targetScale = event.target.closest("a, button, .shot-open") ? 1.7 : 1;
  });

  (function animate() {
    eye.x += (mouse.x - eye.x) * 0.55;
    eye.y += (mouse.y - eye.y) * 0.55;
    scale += (targetScale - scale) * 0.18;
    pupil.x += (look.x - pupil.x) * 0.18;
    pupil.y += (look.y - pupil.y) * 0.18;
    cursor.style.transform = `translate3d(${eye.x}px, ${eye.y}px, 0) translate(-50%, -50%) scale(${scale})`;
    if (dot) {
      dot.style.left = `${pupil.x}%`;
      dot.style.top = `${pupil.y}%`;
    }
    requestAnimationFrame(animate);
  })();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  const progress = document.getElementById("progress");
  window.addEventListener(
    "scroll",
    () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    },
    { passive: true }
  );

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    lang = lang === "tr" ? "en" : "tr";
    localStorage.setItem("akdogan-lang", lang);
    applyLangUi();
    renderProject(getParam());
  });

  applyLangUi();
  renderProject(getParam());
  if (typeof initLightbox === "function") initLightbox();
  initCursor();
});
