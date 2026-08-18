const PINNED_REPOS = [
  "Akdogan-SCADA",
  "TMMT-Assembly-Monitor",
  "UniMan",
  "Statix",
];

const PROJECT_META = {
  "Akdogan-SCADA": {
    title: "Akdogan SCADA",
    description:
      "Web tabanlı endüstriyel izleme ve otomasyon paneli. Canlı sensör verisi, alarmlar ve saha görünümü — C# + HTML/JS.",
    descriptionEn:
      "Web-based industrial monitoring and automation panel. Live sensor data, alarms, and plant view — C# + HTML/JS.",
    live: "https://keremscada.somee.com",
    tags: ["C#", "JavaScript", "SCADA", "PWA"],
    theme: "scada",
    image: "assets/projects/scada.jpg",
  },
  "TMMT-Assembly-Monitor": {
    title: "TMMT Assembly",
    description:
      "Toyota üretim sisteminden ilham alan montaj hattı dijital ikizi. Canlı OEE/SPC, Andon, Jidoka ve Kaizen biletleri.",
    descriptionEn:
      "A digital twin of an assembly line inspired by the Toyota Production System. Live OEE/SPC, Andon, Jidoka, and Kaizen tickets.",
    live: "",
    tags: ["Python", "FastAPI", "React", "WebSocket"],
    theme: "tmmt",
    image: "assets/projects/tmmt.jpg",
  },
  UniMan: {
    title: "UniMan",
    description:
      "Üniversite öğrencileri için hedef not, devamsızlık ve dönem ortalaması. Sade arayüz, hızlı hesap.",
    descriptionEn:
      "Target grades, attendance, and GPA for university students. Simple UI, fast calculations.",
    live: "https://keremakdogan81.github.io/UniMan/www",
    tags: ["JavaScript", "GPA", "Student App"],
    theme: "uniman",
    image: "assets/projects/uniman.jpg",
  },
  Statix: {
    title: "Statix",
    description:
      "Ham satış tablolarını görsel analitiğe ve perakende içgörülerine çeviren yapay zekâ destekli mağaza asistanı.",
    descriptionEn:
      "An AI-assisted store tool that turns raw sales tables into visual analytics and retail insight.",
    live: "",
    tags: ["PHP", "MySQL", "AI", "Analytics"],
    theme: "statix",
    image: "assets/projects/statix.jpg",
  },
};

const I18N = {
  tr: {
    introLine: "Tıkla veya bekle",
    contactBtn: "İLETİŞİME GEÇ",
    navAbout: "Hakkımda",
    navProjects: "Projeler",
    navHome: "Ana sayfa",
    navPath: "Yol",
    navContact: "İletişim",
    openPalette: "Komut paletini aç",
    openBadge: "Müsaitim — DM veya Mail Gönder",
    landingBio:
      "Sakarya Uygulamalı Bilimler'de <strong>Bilgisayar Programcılığı</strong> öğrencisiyim, şu an müsaitim.",
    landingFocus: "Arayüzler ve kullanıcı deneyimleri üzerine odaklı, Düzce / Türkiye'den çalışıyorum.",
    manifesto: "HIZLI,<br>TEMİZ,<br>GÜVENİLİR.",
    about1: "Kerem Akdoğan. <strong>Düzce</strong>’de yaşıyorum, Sakarya Uygulamalı Bilimler’de Bilgisayar Programcılığı okuyorum.",
    about2:
      "Yazılıma <strong>C++</strong> ile başladım. Önce mantık ve algoritma, sonra HTML, CSS ve JavaScript ile ekran. Şu an okulun yanında kendi işlerimi yazıyorum: bir SCADA paneli, bir öğrenci uygulaması, bir montaj hattı izleme aracı, bir mağaza analitiği. Hepsi gerçek bir işe yaraması için çıktı, vitrin için değil.",
    about3:
      "Kodun okunabilir olmasına dikkat ederim. Çalışsın, sade kalsın, karşındaki kişi kaybolmasın yeter. Slogan üretmekten çok bir şeyi bitirmeyi tercih ederim.",
    about4:
      "Boş zamanımda anime izlerim, rekabetçi oyunlar oynarım, müzik açarım. Şu sıralar React ve Tailwind öğreniyorum. Staj ya da freelance bir iş çıkarsa yazman yeterli.",
    skillLang: "Diller & Backend",
    skillTools: "Araçlar",
    skillNext: "Sıradaki",
    nowAria: "Şu an",
    nowKicker: "ŞU AN",
    nowText:
      "TMMT Assembly üzerinde çalışıyorum. Paralelinde React ve Tailwind öğreniyorum. Staj / freelance için açığım.",
    pathTitle: "YOL",
    pathSub: "Nereden geldim, nereye gidiyorum — kopya bir CV değil, gerçek rota.",
    path1t: "C++ ile giriş",
    path1: "Algoritma, bellek, temiz kod. Yazılımı görselden önce mantık olarak öğrendim.",
    path2: "HTML, CSS, JS ile arayüz. Performans ve okunabilirlik aynı anda.",
    path3t: "Saha sistemleri",
    path3: "SCADA, dijital ikiz, analitik paneller. Gerçek problem, gerçek kullanıcı.",
    path4t: "Hedef: mobil",
    path4: "React, React Native. Büyük ölçekli ürünler. Hâlâ yoldayım.",
    statsAria: "Özet",
    statPinned: "Pinli proje",
    statAlgo: "Algoritma temeli",
    statWeb: "Arayüz + panel",
    statOpenLabel: "AÇIK",
    statOpen: "Staj / freelance",
    transition: "Geliştiriyorum.",
    projectsTitle: "PROJELERIM",
    projectsSub: "Gerçek dünya problemlerine çözüm üreten pinli işler — her kart GitHub'daki seçilmiş bir proje.",
    projectsLoading: "Projeler yükleniyor...",
    projectFallback: "GitHub'da pinli proje.",
    screenshot: "ekran görüntüsü",
    githubLabel: "GitHub",
    liveLabel: "Canlı site",
    contactTitle: "BIRLIKTE CALISALIM.",
    contactSub: "Yeni bir proje fikrin mi var? Formu doldur veya doğrudan mail at.",
    emailLabel: "E-posta",
    copy: "Kopyala",
    copied: "Kopyalandı",
    copyFail: "Kopyalanamadı",
    location: "Konum",
    formName: "Adınız",
    formEmail: "E-posta",
    formMessage: "Mesajınız",
    formSend: "Gönder →",
    formOpening: "E-posta uygulamanız açılıyor...",
    mailSubject: "Portfolyo İletişim",
    mailFrom: "Gönderen",
    mailEmail: "E-posta",
    colophon: "Vanilla HTML / CSS / JS · Somee · Framework yok",
    toTop: "Yukarı",
    hudAvailable: "Müsait",
    paletteLabel: "Komut paleti",
    palettePlaceholder: "Git, proje aç, mail at…",
    paletteHint: "↑↓ seç · Enter aç · Esc kapat",
    paletteGithub: "GitHub profil",
    paletteMail: "Mail gönder",
    langAria: "Switch to English",
    pageTitle: "Kerem Akdoğan — Portfolyo",
  },
  en: {
    introLine: "Click or wait",
    contactBtn: "GET IN TOUCH",
    navAbout: "About",
    navProjects: "Projects",
    navHome: "Home",
    navPath: "Path",
    navContact: "Contact",
    openPalette: "Open command palette",
    openBadge: "Available — DM or email me",
    landingBio:
      "Computer Programming student at <strong>Sakarya University of Applied Sciences</strong>. Open for work.",
    landingFocus: "Focused on interfaces and user experience. Working from Düzce / Türkiye.",
    manifesto: "FAST,<br>CLEAN,<br>RELIABLE.",
    about1:
      "Kerem Akdoğan. I live in <strong>Düzce</strong> and study Computer Programming at Sakarya University of Applied Sciences.",
    about2:
      "I started with <strong>C++</strong>. Logic and algorithms first, then HTML, CSS, and JavaScript on screen. Alongside school I build my own work: a SCADA panel, a student app, an assembly-line monitor, a store analytics tool. They exist to be useful, not to look like a showcase.",
    about3:
      "I care about readable code. It should run, stay simple, and not lose the person using it. I would rather finish something than write a slogan.",
    about4:
      "In my free time I watch anime, play competitive games, and put on music. Right now I am learning React and Tailwind. If an internship or freelance gig comes up, just write.",
    skillLang: "Languages & Backend",
    skillTools: "Tools",
    skillNext: "Next",
    nowAria: "Right now",
    nowKicker: "NOW",
    nowText: "Working on TMMT Assembly. Learning React and Tailwind in parallel. Open for internships and freelance.",
    pathTitle: "PATH",
    pathSub: "Where I came from, where I am going — not a copied CV.",
    path1t: "Started with C++",
    path1: "Algorithms, memory, clean code. I learned software as logic before I learned it as UI.",
    path2: "Interfaces with HTML, CSS, and JS. Performance and readability at the same time.",
    path3t: "Field systems",
    path3: "SCADA, digital twins, analytics panels. Real problems, real users.",
    path4t: "Next: mobile",
    path4: "React, React Native. Larger products. Still on the road.",
    statsAria: "Summary",
    statPinned: "Pinned projects",
    statAlgo: "Algorithm foundation",
    statWeb: "UI + panels",
    statOpenLabel: "OPEN",
    statOpen: "Internship / freelance",
    transition: "Building.",
    projectsTitle: "PROJECTS",
    projectsSub: "Pinned work that solves real problems — each card is a selected GitHub repo.",
    projectsLoading: "Loading projects...",
    projectFallback: "Pinned GitHub project.",
    screenshot: "screenshot",
    githubLabel: "GitHub",
    liveLabel: "Live site",
    contactTitle: "LET'S WORK TOGETHER.",
    contactSub: "Got a project idea? Fill the form or email me directly.",
    emailLabel: "Email",
    copy: "Copy",
    copied: "Copied",
    copyFail: "Couldn't copy",
    location: "Location",
    formName: "Your name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send →",
    formOpening: "Opening your email app...",
    mailSubject: "Portfolio contact",
    mailFrom: "From",
    mailEmail: "Email",
    colophon: "Vanilla HTML / CSS / JS · Somee · No framework",
    toTop: "Top",
    hudAvailable: "Available",
    paletteLabel: "Command palette",
    palettePlaceholder: "Go, open a project, send mail…",
    paletteHint: "↑↓ select · Enter open · Esc close",
    paletteGithub: "GitHub profile",
    paletteMail: "Send email",
    langAria: "Türkçeye geç",
    pageTitle: "Kerem Akdoğan — Portfolio",
  },
};

let currentLang = localStorage.getItem("akdogan-lang") === "en" ? "en" : "tr";
let cachedProjects = null;
let refreshPalette = () => {};

function t(key) {
  return I18N[currentLang][key] || I18N.tr[key] || key;
}

function projectDescription(repo) {
  const meta = PROJECT_META[repo.name];
  if (!meta) return t("projectFallback");
  return currentLang === "en" ? meta.descriptionEn || meta.description : meta.description;
}

const FALLBACK_PROJECTS = PINNED_REPOS.map((name) => ({
  name,
  html_url: `https://github.com/KeremAKDOGAN81/${name}`,
  homepage: PROJECT_META[name].live,
  language: PROJECT_META[name].tags[0],
  topics: PROJECT_META[name].tags,
  description: PROJECT_META[name].description,
}));

const githubIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
`;

const linkIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>
`;

function formatTitle(name) {
  return name.replace(/-/g, " ");
}

function getTags(repo) {
  const meta = PROJECT_META[repo.name];
  if (meta?.tags) return meta.tags;
  const tags = repo.topics?.length ? [...repo.topics] : [];
  if (repo.language) tags.unshift(repo.language);
  return tags.slice(0, 4);
}

function renderLaptop(repo) {
  const meta = PROJECT_META[repo.name] || {};
  const theme = meta.theme || "scada";
  const title = meta.title || repo.name;
  const screen = meta.image
    ? `<img src="${meta.image}" alt="${title} ${t("screenshot")}" loading="lazy">`
    : `<div class="ui-mock">
            <div class="ui-bar"><i></i><i></i><i></i></div>
            <div class="ui-body">
              <div class="ui-side"></div>
              <div class="ui-main">
                <div class="ui-chip"></div>
                <div class="ui-row">
                  <div class="ui-chip"></div>
                  <div class="ui-chip"></div>
                  <div class="ui-chip"></div>
                </div>
              </div>
            </div>
          </div>`;

  return `
    <div class="laptop">
      <div class="laptop-lid">
        <div class="laptop-camera"></div>
        <div class="laptop-screen mock-${theme}">
          ${screen}
        </div>
      </div>
      <div class="laptop-base"></div>
    </div>
  `;
}

function renderProjectCard(repo, index) {
  const meta = PROJECT_META[repo.name] || {};
  const tags = getTags(repo);
  const title = meta.title || formatTitle(repo.name);
  const description = projectDescription(repo) || repo.description || t("projectFallback");
  const liveUrl = meta.live || repo.homepage || "";
  const liveLink = liveUrl
    ? `<a href="${liveUrl}" class="project-link" target="_blank" rel="noopener noreferrer" aria-label="${t("liveLabel")}">${linkIcon}</a>`
    : "";

  return `
    <article class="project-card reveal" style="transition-delay: ${index * 0.08}s">
      <div class="project-body">
        <div class="project-links">
          <a href="${repo.html_url}" class="project-link" target="_blank" rel="noopener noreferrer" aria-label="${t("githubLabel")}">${githubIcon}</a>
          ${liveLink}
        </div>
        <h3 class="project-title">${title}</h3>
        <p class="project-desc">${description}</p>
        <div class="project-tags">
          ${tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
      </div>
      <div class="project-visual">${renderLaptop(repo)}</div>
    </article>
  `;
}

async function loadProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const projects = [...FALLBACK_PROJECTS];

  try {
    const results = await Promise.all(
      PINNED_REPOS.map((name) =>
        fetch(`https://api.github.com/repos/KeremAKDOGAN81/${name}`).then((res) => (res.ok ? res.json() : null))
      )
    );

    results.forEach((repo, index) => {
      if (!repo) return;
      projects[index] = {
        ...projects[index],
        html_url: repo.html_url,
        homepage: PROJECT_META[repo.name]?.live || repo.homepage || "",
        language: repo.language,
        topics: repo.topics || projects[index].topics,
      };
    });
  } catch {
    /* fallback list */
  }

  cachedProjects = projects;
  renderProjects();
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid || !cachedProjects) return;
  grid.innerHTML = cachedProjects.map(renderProjectCard).join("");
  observeRevealElements(grid.querySelectorAll(".reveal"));
}

function observeRevealElements(elements) {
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

function initScrollReveal() {
  observeRevealElements(document.querySelectorAll(".reveal:not(.project-card)"));
}

function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const status = document.getElementById("form-status");
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  const subject = encodeURIComponent(`${t("mailSubject")} - ${name}`);
  const body = encodeURIComponent(`${message}\n\n${t("mailFrom")}: ${name}\n${t("mailEmail")}: ${email}`);
  window.location.href = `mailto:akdogankerem81@gmail.com?subject=${subject}&body=${body}`;

  status.textContent = t("formOpening");
  status.className = "form-status success";
}

function applyLang() {
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  document.querySelectorAll(".lang-toggle [data-lang]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.lang === currentLang);
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.setAttribute("aria-label", t("langAria"));

  refreshPalette();
  renderProjects();
}

function initI18n() {
  applyLang();

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    currentLang = currentLang === "tr" ? "en" : "tr";
    localStorage.setItem("akdogan-lang", currentLang);
    applyLang();
  });
}

function initIntro() {
  const intro = document.getElementById("intro");
  const countEl = document.getElementById("intro-count");
  const barEl = document.getElementById("intro-bar");
  if (!intro) return;

  document.body.classList.add("intro-lock");

  const duration = 2200;
  const started = performance.now();
  let done = false;

  function closeIntro() {
    if (done) return;
    done = true;
    intro.classList.add("is-leaving");
    document.body.classList.remove("intro-lock");
    window.setTimeout(() => intro.remove(), 1100);
  }

  intro.addEventListener("click", closeIntro);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      closeIntro();
    }
  });

  function tick(now) {
    if (done) return;
    const progress = Math.min((now - started) / duration, 1);
    const value = Math.round(progress * 100);
    if (countEl) countEl.textContent = String(value).padStart(2, "0");
    if (barEl) barEl.style.width = `${value}%`;
    if (progress < 1) requestAnimationFrame(tick);
    else closeIntro();
  }

  requestAnimationFrame(tick);
}

function initExtras() {
  const progress = document.getElementById("progress");
  window.addEventListener("scroll", () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? window.scrollY / max : 0;
    progress.style.transform = `scaleX(${value})`;
  }, { passive: true });

  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("akdogankerem81@gmail.com");
        copyBtn.textContent = t("copied");
        window.setTimeout(() => {
          copyBtn.textContent = t("copy");
        }, 1800);
      } catch {
        copyBtn.textContent = t("copyFail");
      }
    });
  }

  const clock = document.getElementById("hud-clock");
  const tickClock = () => {
    if (!clock) return;
    const now = new Date();
    const time = now.toLocaleTimeString("tr-TR", {
      timeZone: "Europe/Istanbul",
      hour: "2-digit",
      minute: "2-digit",
    });
    clock.textContent = `Düzce ${time}`;
  };
  tickClock();
  window.setInterval(tickClock, 10000);

  document.getElementById("to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  initMagnetic();
  initTilt();
  initPalette();
}

function initMagnetic() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0, 0)";
    });
  });
}

function initTilt() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.addEventListener("mousemove", (event) => {
    document.querySelectorAll(".laptop").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const x = (event.clientX - (rect.left + rect.width / 2)) / 28;
      const y = (event.clientY - (rect.top + rect.height / 2)) / 28;
      el.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });
  });
}

function initPalette() {
  const root = document.getElementById("palette");
  const input = document.getElementById("palette-input");
  const list = document.getElementById("palette-list");
  const openBtn = document.getElementById("open-palette");
  if (!root || !input || !list) return;

  const commands = () => [
    { label: t("navHome"), href: "#home" },
    { label: t("navAbout"), href: "#about" },
    { label: t("navPath"), href: "#path" },
    { label: t("navProjects"), href: "#projects" },
    { label: t("navContact"), href: "#contact" },
    { label: "Akdogan SCADA", href: "https://github.com/KeremAKDOGAN81/Akdogan-SCADA" },
    { label: "TMMT Assembly", href: "https://github.com/KeremAKDOGAN81/TMMT-Assembly-Monitor" },
    { label: "UniMan", href: "https://github.com/KeremAKDOGAN81/UniMan" },
    { label: "Statix", href: "https://github.com/KeremAKDOGAN81/Statix" },
    { label: t("paletteGithub"), href: "https://github.com/KeremAKDOGAN81" },
    { label: t("paletteMail"), href: "mailto:akdogankerem81@gmail.com" },
  ];

  let active = 0;
  let filtered = commands();

  function render() {
    list.innerHTML = filtered
      .map((item, index) => `<li class="${index === active ? "is-active" : ""}" data-href="${item.href}">${item.label}</li>`)
      .join("");
  }

  function openPalette() {
    root.hidden = false;
    input.value = "";
    filtered = commands();
    active = 0;
    render();
    input.focus();
  }

  function closePalette() {
    root.hidden = true;
  }

  function run(href) {
    closePalette();
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.open(href, href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
  }

  openBtn?.addEventListener("click", openPalette);
  root.addEventListener("click", (event) => {
    if (event.target === root) closePalette();
  });
  list.addEventListener("click", (event) => {
    const item = event.target.closest("li");
    if (item) run(item.dataset.href);
  });

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    filtered = commands().filter((item) => item.label.toLowerCase().includes(q));
    active = 0;
    render();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (root.hidden) openPalette();
      else closePalette();
      return;
    }
    if (root.hidden) return;
    if (event.key === "Escape") closePalette();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      active = Math.min(active + 1, filtered.length - 1);
      render();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      active = Math.max(active - 1, 0);
      render();
    }
    if (event.key === "Enter" && filtered[active]) run(filtered[active].href);
  });

  refreshPalette = () => {
    filtered = commands();
    active = 0;
    render();
  };
}

function initCursor() {
  const cursor = document.getElementById("cursor");
  if (!cursor) return;

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover) {
    cursor.remove();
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

  document.addEventListener("mousedown", () => {
    targetScale = 0.82;
  });

  document.addEventListener("mouseup", () => {
    targetScale = 1;
  });

  document.addEventListener("mouseover", (event) => {
    const hoverable = event.target.closest("a, button, .btn-submit, .project-card");
    targetScale = hoverable ? 1.7 : 1;
  });

  function animate() {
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
  }

  animate();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  initI18n();
  initIntro();
  initCursor();
  initScrollReveal();
  initExtras();
  loadProjects();

  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", handleFormSubmit);
});
