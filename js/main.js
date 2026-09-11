const SITE_URL = "http://akdogankerem.somee.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/keremakdo%C4%9Fan/";
const FORM_ENDPOINT = "https://formsubmit.co/ajax/akdogankerem81@gmail.com";

const I18N = {
  tr: {
    introMotto1: "HIZLI",
    introMotto2: "TEMIZ",
    introMotto3: "GUVENILIR",
    contactBtn: "ILETISIME GEC",
    navAbout: "Hakkımda",
    navProjects: "Projeler",
    navCase: "Case",
    navHome: "Ana sayfa",
    navPath: "Yol",
    navContact: "İletişim",
    openPalette: "Komut paletini aç",
    openBadge: "Staj / freelance",
    landingBio:
      "<strong>Web arayüzleri ve saha panelleri</strong> yazıyorum.",
    landingFocus: "Bilgisayar Programcılığı öğrencisi, Düzce / Türkiye. Staj ve freelance için açığım.",
    aboutKicker: "HAKKIMDA",
    manifesto: "Yazılım, sanat ve<br>mühendisliğin birleşimidir.",
    manifestoCite: "Bill Gates",
    about1:
      "Adım Kerem Akdoğan — <strong>Sakarya Uygulamalı Bilimler Üniversitesi</strong>'nde Bilgisayar Programcılığı okuyorum ve önümüzdeki dönem eğitimime Polonya'da Erasmus yaparak devam edeceğim.",
    about2:
      "Küçük yaştan beri bilgisayara ilgim var; sadece merak etmekle kalmadım, yıllardır aktif kullanıyorum. Yazılıma <strong>C++</strong> ile girdim, temeli oturttuktan sonra front-end öğrenerek devam ettim; bu süre boyunca okulda ve kendi başıma farklı alanlarda projeler geliştirdim.",
    about3:
      "Şu an belirli bir sektör hedefim yok — web, saha yazılımı ya da başka bir alan fark etmez; hangi alanda çalışmaya başlarsam başlayayım, o işin içinde en iyisi olmaya çalışacağım.",
    about4:
      "Staj ve freelance için açığım. Web arayüzü, saha paneli veya küçük ölçekli bir yazılım ihtiyacı olan ekiplerle çalışabilirim; okulun yanında gerçek projede deneyim kazanmak istiyorum.",
    skillFocus: "Odak",
    skillLang: "Diller & Backend",
    skillTools: "Araçlar",
    skillNext: "Sıradaki",
    pathTitle: "YOL",
    pathSub: "C++. Ekran. Saha.",
    path1t: "C++ ile giriş",
    path1: "Algoritma ve temiz kod.",
    path2t: "Front-End",
    path2: "HTML, CSS, JS.",
    path3t: "Saha sistemleri",
    path3: "SCADA, dijital ikiz, canlı panel.",
    path4t: "Mobil",
    path4: "UniMan — React Native / Expo.",
    caseKicker: "CASE STUDIES",
    caseTitle: "AKDOGAN SCADA",
    caseSub: "Küçük hatlar için web SCADA.",
    caseIntro:
      "Pahalı lisanslı HMI yerine web paneli. Canlı KPI, trend, alarm.",
    caseTabScada: "SCADA",
    caseTabTmmt: "TMMT",
    caseTabUniman: "UNIMAN",
    caseTmmtTitle: "TMMT ASSEMBLY",
    caseTmmtSub: "Montaj hattı dijital ikizi — OEE, SPC, Andon ve Kaizen tek ekranda.",
    caseTmmtIntro:
      "Altı istasyonlu montaj hattı paneli. OEE, SPC, Andon, Kaizen.",
    caseT1t: "Problem",
    caseT1: "OEE, SPC ve Andon ayrı yerlerde; hat durunca resim geç oluşuyordu.",
    caseT2t: "Çözüm",
    caseT2: "Altı istasyonlu dijital ikiz: WebSocket ile canlı kartlar, SPC grafiği, Kaizen biletleri.",
    caseT3t: "Sonuç",
    caseT3: "Altı istasyon (Pres → PHEV) tek operatör ekranında. Canlı demo yok; kaynak GitHub'da.",
    case1t: "Problem",
    case1: "Operatör sıcaklık ve basıncı farklı ekranlardan takip ediyordu. Excel ve eski HMI yavaş; alarm geç geliyordu.",
    case2t: "Çözüm",
    case2: "Web tabanlı panel: canlı KPI kartları, trend grafiği, alarm listesi. C# + JavaScript, Somee üzerinde.",
    case3t: "Sonuç",
    case3: "Canlı: keremscada.somee.com — Hat-1 fırın KPI, trend ve alarm tek ekranda. PWA (tablet) sırada.",
    caseU1t: "Problem",
    caseU1: "Final hedefi Excel'de; program ayrı notta. Web UniMan hesaplıyordu ama telefonda durmuyordu.",
    caseU2t: "Çözüm",
    caseU2: "React Native / Expo: Final + AGNO, haftalık program, not, hatırlatma ve devamsızlık. Veri telefonda.",
    caseU3t: "Sonuç",
    caseU3: "uniman-app — Campus Ink, Android, SQLite, yerel bildirim (com.uniman.app).",
    caseUnimanTitle: "UNIMAN",
    caseUnimanSub: "Öğrenci mobil uygulaması — final, AGNO, program, not, hatırlatma.",
    caseUnimanIntro:
      "Web UniMan'ın React Native sürümü. Veri telefonda kalır.",
    caseDetail: "Detay sayfası →",
    transition: "Geliştiriyorum.",
    transitionSub: "Web arayüzü, saha paneli ve küçük araçlar.",
    transitionProjects: "SCADA · TMMT · UniMan",
    projectsKicker: "SECILMIS ISLER",
    projectsTitle: "PROJELERIM",
    projectsSub: "Gerçek işler. Pinli GitHub projeleri.",
    projectsLoading: "Projeler yükleniyor...",
    projectFallback: "GitHub'da pinli proje.",
    projectDetail: "Detay",
    screenshot: "ekran görüntüsü",
    githubLabel: "GitHub",
    liveLabel: "Canlı site",
    contactKicker: "BIRLIKTE URETELIM",
    contactTitle: "BIRLIKTE CALISALIM.",
    contactSub: "Staj, freelance veya küçük bir panel.",
    workLabel: "Açığım",
    workOpen: "Staj ve freelance. Arayüz, saha paneli, küçük araç.",
    formSuccess: "Mesajın iletildi.",
    emailLabel: "E-posta",
    copy: "Kopyala",
    copied: "Kopyalandı",
    copyFail: "Kopyalanamadı",
    location: "Konum",
    formName: "Adınız",
    formEmail: "E-posta",
    formMessage: "Mesajınız",
    formSend: "Gönder →",
    formSending: "Gönderiliyor...",
    formError: "Gönderilemedi. Doğrudan mail atabilirsin.",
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
    paletteLinkedin: "LinkedIn profil",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    langAria: "Switch to English",
    pageTitle: "Kerem Akdoğan — Portfolyo",
  },
  en: {
    introMotto1: "FAST",
    introMotto2: "CLEAN",
    introMotto3: "RELIABLE",
    contactBtn: "GET IN TOUCH",
    navAbout: "About",
    navProjects: "Projects",
    navCase: "Case",
    navHome: "Home",
    navPath: "Path",
    navContact: "Contact",
    openPalette: "Open command palette",
    openBadge: "Internship / freelance",
    landingBio:
      "I build <strong>web interfaces and field panels</strong>.",
    landingFocus: "Computer Programming student in Düzce / Türkiye. Open for internships and freelance.",
    aboutKicker: "ABOUT",
    manifesto: "Software is a great combination<br>between artistry and engineering.",
    manifestoCite: "Bill Gates",
    about1:
      "My name is Kerem Akdoğan — I study Computer Programming at <strong>Sakarya University of Applied Sciences</strong>, and next term I will continue my studies in Poland on Erasmus.",
    about2:
      "I have been interested in computers since I was young; I did not just watch from the sidelines, I have used them actively for years. I got into software through <strong>C++</strong>, built a solid base, then moved on through front-end, and along the way I developed projects in different areas — both at school and on my own.",
    about3:
      "I do not have a single sector locked in as a goal — web, field software, or something else; wherever I start working, I will try to be as good as I can in that field.",
    about4:
      "I am open to internships and freelance work. I can join teams that need a web interface, a field panel, or a small piece of software; I want to gain experience on real projects alongside my studies.",
    skillFocus: "Focus",
    skillLang: "Languages & Backend",
    skillTools: "Tools",
    skillNext: "Next",
    pathTitle: "PATH",
    pathSub: "C++. Screen. Field.",
    path1t: "Started with C++",
    path1: "Algorithms and clean code.",
    path2t: "Front-End",
    path2: "HTML, CSS, JS.",
    path3t: "Field systems",
    path3: "SCADA, digital twins, live panels.",
    path4t: "Mobile",
    path4: "UniMan — React Native / Expo.",
    caseKicker: "CASE STUDIES",
    caseTitle: "AKDOGAN SCADA",
    caseSub: "Web SCADA for small lines.",
    caseIntro:
      "A web panel instead of a licensed HMI. Live KPI, trend, alarms.",
    caseTabScada: "SCADA",
    caseTabTmmt: "TMMT",
    caseTabUniman: "UNIMAN",
    caseTmmtTitle: "TMMT ASSEMBLY",
    caseTmmtSub: "Assembly line digital twin — OEE, SPC, Andon, and Kaizen on one screen.",
    caseTmmtIntro:
      "Six-station assembly panel. OEE, SPC, Andon, Kaizen.",
    caseT1t: "Problem",
    caseT1: "OEE, SPC, and Andon lived in different places; when the line stopped, the picture arrived late.",
    caseT2t: "Solution",
    caseT2: "Six-station digital twin: live cards over WebSocket, SPC chart, Kaizen tickets.",
    caseT3t: "Result",
    caseT3: "Six stations (Press → PHEV) on one operator screen. No live demo; source on GitHub.",
    case1t: "Problem",
    case1: "The operator tracked temperature and pressure on different screens. Excel and the old HMI were slow; alarms arrived late.",
    case2t: "Solution",
    case2: "A web panel: live KPI cards, trend chart, alarm list. C# + JavaScript, hosted on Somee.",
    case3t: "Result",
    case3: "Live: keremscada.somee.com — Line-1 furnace KPI, trend, and alarms on one screen. PWA (tablet) is next.",
    caseU1t: "Problem",
    caseU1: "Final targets in Excel, schedule in another note. Web UniMan could calculate — it didn't live on the phone.",
    caseU2t: "Solution",
    caseU2: "React Native / Expo: Final + GPA, weekly schedule, notes, reminders, and attendance. Data stays on-device.",
    caseU3t: "Result",
    caseU3: "uniman-app — Campus Ink, Android, SQLite, local notifications (com.uniman.app).",
    caseUnimanTitle: "UNIMAN",
    caseUnimanSub: "Student mobile app — finals, GPA, schedule, notes, reminders.",
    caseUnimanIntro:
      "The React Native version of web UniMan. Data stays on the phone.",
    caseDetail: "Detail page →",
    transition: "Building.",
    transitionSub: "Web interfaces, field panels, and small tools.",
    transitionProjects: "SCADA · TMMT · UniMan",
    projectsKicker: "SELECTED WORK",
    projectsTitle: "PROJECTS",
    projectsSub: "Selected GitHub work.",
    projectsLoading: "Loading projects...",
    projectFallback: "Pinned GitHub project.",
    projectDetail: "Details",
    screenshot: "screenshot",
    githubLabel: "GitHub",
    liveLabel: "Live site",
    contactKicker: "LET'S BUILD",
    contactTitle: "LET'S WORK TOGETHER.",
    contactSub: "Internship, freelance, or a small panel.",
    workLabel: "Open for",
    workOpen: "Internships and freelance. UI, field panels, small tools.",
    emailLabel: "Email",
    copy: "Copy",
    copied: "Copied",
    copyFail: "Couldn't copy",
    location: "Location",
    formName: "Your name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send →",
    formSending: "Sending...",
    formSuccess: "Message sent.",
    formError: "Could not send. You can email me directly.",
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
    paletteLinkedin: "LinkedIn profile",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langAria: "Türkçeye geç",
    pageTitle: "Kerem Akdoğan — Portfolio",
  },
};

let currentLang = localStorage.getItem("akdogan-lang") === "en" ? "en" : "tr";
let cachedProjects = null;
let activeCase = "scada";

const CASE_HEADERS = {
  scada: {
    title: () => t("caseTitle"),
    sub: () => t("caseSub"),
    intro: () => t("caseIntro"),
  },
  tmmt: {
    title: () => t("caseTmmtTitle"),
    sub: () => t("caseTmmtSub"),
    intro: () => t("caseTmmtIntro"),
  },
  uniman: {
    title: () => t("caseUnimanTitle"),
    sub: () => t("caseUnimanSub"),
    intro: () => t("caseUnimanIntro"),
  },
};

function updateCaseHeader(id = activeCase) {
  const meta = CASE_HEADERS[id];
  if (!meta) return;
  const heading = document.getElementById("case-heading");
  const sub = document.getElementById("case-sub");
  const intro = document.getElementById("case-intro");
  if (heading) heading.textContent = meta.title();
  if (sub) sub.textContent = meta.sub();
  if (intro) intro.textContent = meta.intro();
}

function renderProjectSkeletonCard() {
  return `
    <article class="project-card project-skeleton" aria-hidden="true">
      <div class="project-body">
        <div class="skeleton-block skeleton-title"></div>
        <div class="skeleton-block skeleton-line"></div>
        <div class="skeleton-block skeleton-line short"></div>
        <div class="skeleton-block skeleton-line shorter"></div>
        <div class="skeleton-tags">
          <span class="skeleton-block skeleton-tag"></span>
          <span class="skeleton-block skeleton-tag"></span>
          <span class="skeleton-block skeleton-tag"></span>
        </div>
      </div>
      <div class="project-visual">
        <div class="skeleton-block skeleton-screen"></div>
      </div>
    </article>
  `;
}

function showProjectSkeletons() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.innerHTML = Array(3).fill(renderProjectSkeletonCard()).join("");
}
let refreshPalette = () => {};

function t(key) {
  return I18N[currentLang][key] || I18N.tr[key] || key;
}

function projectDescription(repo) {
  return (
    getProjectField(repo.name, "overview", currentLang) ||
    getProjectField(repo.name, "description", currentLang) ||
    t("projectFallback")
  );
}

const FALLBACK_PROJECTS = PINNED_REPOS.map((name) => ({
  name,
  html_url: `https://github.com/KeremAKDOGAN81/${githubRepoName(name)}`,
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

function renderPhone(repo) {
  const meta = PROJECT_META[repo.name] || {};
  const title = meta.title || repo.name;
  const src = meta.image || "";
  return `
    <div class="phone-device">
      <div class="phone-device-notch" aria-hidden="true"></div>
      <div class="phone-device-screen mock-${meta.theme || "uniman"}">
        ${src ? `<img src="${src}" alt="${title} ${t("screenshot")}" loading="lazy">` : ""}
      </div>
    </div>
  `;
}

function renderLaptop(repo) {
  const meta = PROJECT_META[repo.name] || {};
  if (meta.device === "phone") return renderPhone(repo);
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

  const detailUrl = projectPageUrl(repo.name);

  return `
    <article class="project-card reveal" style="transition-delay: ${index * 0.08}s">
      <a href="${detailUrl}" class="project-card-cover" aria-label="${title} — ${t("projectDetail")}"></a>
      <div class="project-body">
        <div class="project-links">
          <a href="${repo.html_url}" class="project-link" target="_blank" rel="noopener noreferrer" aria-label="${t("githubLabel")}">${githubIcon}</a>
          ${liveLink}
        </div>
        <h3 class="project-title"><a href="${detailUrl}">${title}</a></h3>
        <p class="project-desc">${description}</p>
        <div class="project-tags">
          ${tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
        <a href="${detailUrl}" class="project-more">${t("projectDetail")} →</a>
      </div>
      <a href="${detailUrl}" class="project-visual">${renderLaptop(repo)}</a>
    </article>
  `;
}

async function loadProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  showProjectSkeletons();

  const projects = [...FALLBACK_PROJECTS];

  try {
    const results = await Promise.all(
      PINNED_REPOS.map((name) =>
        fetch(`https://api.github.com/repos/KeremAKDOGAN81/${githubRepoName(name)}`).then((res) => (res.ok ? res.json() : null))
      )
    );

    results.forEach((repo, index) => {
      if (!repo) return;
      projects[index] = {
        ...projects[index],
        html_url: repo.html_url,
        homepage: PROJECT_META[PINNED_REPOS[index]]?.live || repo.homepage || "",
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
          if (entry.target.closest(".path-list")) {
            entry.target.closest(".path-list").classList.add("is-drawn");
          }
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

async function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const status = document.getElementById("form-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  status.textContent = t("formSending");
  status.className = "form-status";
  if (submitBtn) submitBtn.disabled = true;

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `${t("mailSubject")} - ${name}`,
        _template: "table",
      }),
    });

    if (!response.ok) throw new Error("form failed");

    status.textContent = t("formSuccess");
    status.className = "form-status success";
    form.reset();
  } catch {
    const subject = encodeURIComponent(`${t("mailSubject")} - ${name}`);
    const body = encodeURIComponent(`${message}\n\n${t("mailFrom")}: ${name}\n${t("mailEmail")}: ${email}`);
    window.location.href = `mailto:akdogankerem81@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = t("formOpening");
    status.className = "form-status success";
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function initFormSentNotice() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("sent") !== "1") return;

  const status = document.getElementById("form-status");
  if (status) {
    status.textContent = t("formSuccess");
    status.className = "form-status success";
  }

  if (window.location.hash !== "#contact") {
    window.location.hash = "contact";
  }

  window.history.replaceState({}, "", `${window.location.pathname}#contact`);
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

  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.setAttribute("aria-label", t("langAria"));
  });

  refreshPalette();
  renderProjects();
  updateCaseHeader(activeCase);

  const menuBtn = document.getElementById("mobile-menu-btn");
  if (menuBtn) menuBtn.setAttribute("aria-label", t("menuOpen"));
  const menuClose = document.getElementById("mobile-nav-close");
  if (menuClose) menuClose.setAttribute("aria-label", t("menuClose"));
}

function initI18n() {
  applyLang();

  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = currentLang === "tr" ? "en" : "tr";
      localStorage.setItem("akdogan-lang", currentLang);
      applyLang();
    });
  });
}

function initIntro() {
  const intro = document.getElementById("intro");
  const barEl = document.getElementById("intro-bar");
  if (!intro) {
    document.body.classList.add("hero-in");
    return;
  }

  if (sessionStorage.getItem("akdogan-intro-seen")) {
    intro.remove();
    document.body.classList.add("hero-in");
    return;
  }

  document.body.classList.add("intro-lock");

  const duration = 2200;
  const started = performance.now();
  let done = false;

  function closeIntro() {
    if (done) return;
    done = true;
    sessionStorage.setItem("akdogan-intro-seen", "1");
    intro.classList.add("is-leaving");
    document.body.classList.add("hero-in");
    document.body.classList.remove("intro-lock");
    window.setTimeout(() => intro.remove(), 1100);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    sessionStorage.setItem("akdogan-intro-seen", "1");
    closeIntro();
    return;
  }

  intro.addEventListener("click", closeIntro);
  document.addEventListener("keydown", (event) => {
    if (done) return;
    if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      closeIntro();
    }
  });

  function tick(now) {
    if (done) return;
    const progress = Math.min((now - started) / duration, 1);
    if (barEl) barEl.style.width = `${Math.round(progress * 100)}%`;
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
  initHeroParallax();
  initSiteNav();
  initCaseTabs();
}

function initSiteNav() {
  const nav = document.getElementById("site-nav");
  const hero = document.getElementById("home");
  const links = nav?.querySelectorAll("[data-nav]");
  if (!nav || !hero) return;

  const sections = ["about", "case", "projects", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    const show = window.scrollY > hero.offsetHeight * 0.72;
    nav.hidden = !show;
    nav.classList.toggle("is-visible", show);

    if (!links?.length) return;
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 140) current = section.id;
    });
    links.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === current);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-nav-close");
  const menu = document.getElementById("mobile-nav");
  if (!btn || !menu) return;

  const introActive = () => Boolean(document.getElementById("intro"));

  const openMenu = () => {
    menu.hidden = false;
    menu.classList.add("is-open");
    btn.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    if (!introActive()) document.body.classList.add("intro-lock");
  };

  const closeMenu = () => {
    menu.hidden = true;
    menu.classList.remove("is-open");
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    if (!introActive()) document.body.classList.remove("intro-lock");
  };

  closeMenu();

  btn.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  closeBtn?.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
  });
}

function initCaseTabs() {
  const tabs = document.querySelectorAll(".case-tab");
  const panels = document.querySelectorAll(".case-panel");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.case;
      if (!id) return;
      activeCase = id;

      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });

      panels.forEach((panel) => {
        const active = panel.dataset.casePanel === id;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });

      updateCaseHeader(id);
    });
  });
}

function initHeroParallax() {
  const hero = document.querySelector(".hero");
  const stage = document.querySelector(".hero-parallax");
  if (!hero || !stage) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const update = () => {
    const rect = hero.getBoundingClientRect();
    const travel = Math.max(rect.height * 0.55, 1);
    const p = Math.min(1, Math.max(0, -rect.top / travel));
    stage.style.setProperty("--hero-p", p.toFixed(3));
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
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
    document.querySelectorAll(".laptop, .phone-device").forEach((el) => {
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
    { label: t("navCase"), href: "#case" },
    { label: t("navProjects"), href: "#projects" },
    { label: t("navContact"), href: "#contact" },
    { label: "Akdogan SCADA", href: "https://github.com/KeremAKDOGAN81/Akdogan-SCADA" },
    { label: "TMMT Assembly", href: "https://github.com/KeremAKDOGAN81/TMMT-Assembly-Monitor" },
    { label: "UniMan", href: "https://github.com/KeremAKDOGAN81/uniman-app" },
    { label: t("paletteLinkedin"), href: LINKEDIN_URL },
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
    const hoverable = event.target.closest("a, button, .btn-submit, .project-card, .shot-open");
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
  initMobileMenu();
  initIntro();
  initCursor();
  initScrollReveal();
  initExtras();
  initFormSentNotice();
  loadProjects();

  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", handleFormSubmit);
});
