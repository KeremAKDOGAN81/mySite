const PINNED_REPOS = [
  "Akdogan-SCADA",
  "TMMT-Assembly-Monitor",
  "UniMan",
];

const PROJECT_META = {
  "Akdogan-SCADA": {
    title: "Akdogan SCADA",
    description:
      "Web tabanlı endüstriyel izleme ve otomasyon paneli. Canlı sensör verisi, alarmlar ve saha görünümü — C# + HTML/JS.",
    descriptionEn:
      "Web-based industrial monitoring and automation panel. Live sensor data, alarms, and plant view — C# + HTML/JS.",
    overview:
      "Endüstriyel hat izleme için sıfırdan yazdığım web SCADA paneli. Excel ve eski HMI yerine tek ekranda sıcaklık, basınç, OEE, alarm ve trend.",
    overviewEn:
      "A web SCADA panel I built from scratch for line monitoring. Temperature, pressure, OEE, alarms, and trends on one screen — instead of Excel and an old HMI.",
    context:
      "SCADA sistemleri genelde pahalı lisanslı yazılımlarla geliyor. Küçük bir hat veya okul/atölye ortamında operatörün ihtiyacı basit: anlık değerleri görmek, alarmı kaçırmamak, telefondan bakabilmek. Bu projeyi tam da bu boşluğu doldurmak için başlattım.",
    contextEn:
      "SCADA systems usually come with expensive licensed software. On a small line or in a school/workshop setting, the operator needs something simpler: see live values, never miss an alarm, check from a phone. I started this project to fill that gap.",
    why:
      "Excel'e manuel veri girmek yavaş ve hatayı artırıyordu. Eski HMI ekranı sadece birkaç tag gösteriyordu; trend ve alarm geçmişi yoktu. Web tabanlı bir panel hem ucuz host edilebilir hem de arayüzü istediğim gibi sade tutabilirim.",
    whyEn:
      "Manual data entry into Excel was slow and error-prone. The old HMI only showed a few tags; no trend or alarm history. A web panel can be hosted cheaply and I can keep the UI as simple as I want.",
    built:
      "Hat-1 fırınlar için özet ekran, canlı KPI kartları (sıcaklık, basınç, OEE), 15 dakikalık trend grafiği ve alarm listesi yazdım. C# tarafında veri okuma/API, önde vanilla HTML, CSS ve JavaScript. Somee üzerinde yayınladım; PWA ile sahada tabletten açılması hedef.",
    builtEn:
      "I built a line overview for Line-1 furnaces, live KPI cards (temperature, pressure, OEE), a 15-minute trend chart, and an alarm list. C# for data/API, vanilla HTML, CSS, and JavaScript up front. Deployed on Somee; goal is PWA access from a tablet on the floor.",
    audience:
      "Küçük üretim hatları, atölye/teknokent ortamları, SCADA'ya yeni giren operatörler ve endüstriyel yazılım öğrenmek isteyen geliştiriciler için uygun. Büyük fabrika MES'i değil — tek hat, tek ekran, hızlı bakış.",
    audienceEn:
      "Suited for small production lines, workshop/tech environments, operators new to SCADA, and developers learning industrial software. Not a full factory MES — one line, one screen, quick glance.",
    audienceItems: [
      "Hat operatörü — anlık sıcaklık/basınç",
      "Bakım teknisyeni — alarm geçmişi",
      "Küçük işletme — düşük maliyetli izleme",
      "Öğrenci/geliştirici — SCADA mantığı öğrenmek",
    ],
    audienceItemsEn: [
      "Line operator — live temp/pressure",
      "Maintenance tech — alarm history",
      "Small business — low-cost monitoring",
      "Student/developer — learn SCADA logic",
    ],
    role: "Tek geliştirici: gereksinim analizi, C# backend, arayüz, Somee deploy. Sensör simülasyonu ve tag yapısını kendim kurdum.",
    roleEn:
      "Solo developer: requirements, C# backend, UI, Somee deploy. I set up the sensor simulation and tag structure myself.",
    problem:
      "Operatör sıcaklık ve basıncı farklı ekranlardan takip ediyordu. Excel güncellemesi gecikiyor; alarm geç fark ediliyordu. Mobilden bakmak mümkün değildi.",
    problemEn:
      "The operator tracked temperature and pressure on different screens. Excel updates lagged; alarms were noticed late. No mobile access.",
    solution:
      "Tek panelde KPI + trend + alarm. Koyu endüstriyel tema, okunaklı tipografi. Backend'den periyodik veri çekimi; arayüz sade ve gürültüsüz.",
    solutionEn:
      "One panel for KPI + trend + alarms. Dark industrial theme, readable typography. Periodic data pull from backend; UI stays simple and quiet.",
    result:
      "Hat-1 durumu tek bakışta. http://keremscada.somee.com üzerinde canlı (hosting durumuna bağlı). GitHub'da açık kaynak; PWA adımı sırada.",
    resultEn:
      "Line-1 status at a glance. Live on keremscada.somee.com (depends on hosting). Open source on GitHub; PWA step is next.",
    learnings:
      "Endüstriyel arayüzde az renk, büyük rakam, net alarm rengi işe yarıyor. Canlı veri olmadan önce simülasyonla UI'ı bitirmek doğru karar oldu.",
    learningsEn:
      "In industrial UI, fewer colors, big numbers, and clear alarm colors work. Finishing the UI with simulation before live data was the right call.",
    features: [
      "Canlı sıcaklık, basınç ve OEE kartları",
      "15 dk trend grafiği",
      "Alarm ve hat özeti",
      "Koyu endüstriyel arayüz",
      "PWA / mobil erişim hedefi",
    ],
    featuresEn: [
      "Live temperature, pressure, and OEE cards",
      "15-minute trend chart",
      "Alarm and line overview",
      "Dark industrial UI",
      "PWA / mobile access target",
    ],
    live: "http://keremscada.somee.com",
    tags: ["C#", "JavaScript", "SCADA", "PWA"],
    theme: "scada",
    image: "assets/projects/scada/dashboard.png",
    gallery: [
      "assets/projects/scada/dashboard.png",
      "assets/projects/scada/kpi.png",
      "assets/projects/scada/chart.png",
      "assets/projects/scada/monitor.png",
      "assets/projects/scada/groups.png",
      "assets/projects/scada/plc.png",
      "assets/projects/scada/alarms.png",
      "assets/projects/scada/signals.png",
    ],
    status: "live",
  },
  "TMMT-Assembly-Monitor": {
    title: "TMMT Assembly",
    description:
      "Toyota üretim sisteminden ilham alan montaj hattı dijital ikizi. Canlı OEE/SPC, Andon, Jidoka ve Kaizen biletleri.",
    descriptionEn:
      "A digital twin of an assembly line inspired by the Toyota Production System. Live OEE/SPC, Andon, Jidoka, and Kaizen tickets.",
    overview:
      "Montaj hattını ekrana taşıyan dijital ikiz. Altı istasyon, canlı OEE, SPC grafiği ve darboğaz vurgusu — üretim mühendisliği derslerinden ilham.",
    overviewEn:
      "A digital twin of an assembly line. Six stations, live OEE, SPC chart, and bottleneck highlight — inspired by production engineering coursework.",
    context:
      "Toyota Production System (TPS) kavramlarını — OEE, Andon, Jidoka, darboğaz — gerçek bir arayüzde denemek istedim. Kağıt üzerinde kalmasın, operatör ekranında ne görünür onu modelleyeyim dedim.",
    contextEn:
      "I wanted to try TPS concepts — OEE, Andon, Jidoka, bottleneck — in a real UI. Not on paper; model what the operator actually sees on screen.",
    why:
      "Montaj hattında duruş olduğunda neden geç anlaşılıyor. OEE bir yerde, SPC başka yerde, Andon ayrı. Tek ekranda birleşmezse operatör ve hat sorumlusu aynı resmi göremiyor.",
    whyEn:
      "When the line stops, the reason is understood late. OEE in one place, SPC elsewhere, Andon separate. Without one screen, operator and line lead don't share the same picture.",
    built:
      "Altı istasyon kartı (Pres, Kaynak, Boya, Montaj, Kalite, PHEV), her birinde OEE, cycle, scrap. SPC X-bar grafiği, darboğaz etiketi, Andon durumu. Python FastAPI backend, React frontend, WebSocket ile canlı güncelleme.",
    builtEn:
      "Six station cards (Press, Weld, Paint, Assembly, Quality, PHEV), each with OEE, cycle, scrap. SPC X-bar chart, bottleneck tag, Andon status. Python FastAPI backend, React frontend, live updates over WebSocket.",
    audience:
      "Üretim mühendisliği öğrencileri, lean manufacturing meraklıları, dijital ikiz prototipi arayan küçük fabrikalar ve TPS kavramlarını yazılımda görmek isteyen geliştiriciler.",
    audienceEn:
      "Production engineering students, lean manufacturing enthusiasts, small factories looking for a digital twin prototype, and developers who want to see TPS concepts in software.",
    audienceItems: [
      "Hat sorumlusu — OEE ve darboğaz",
      "Operatör — Andon durumu",
      "Kalite ekibi — SPC grafiği",
      "Öğrenci — TPS + yazılım birleşimi",
    ],
    audienceItemsEn: [
      "Line lead — OEE and bottleneck",
      "Operator — Andon status",
      "Quality team — SPC chart",
      "Student — TPS + software combined",
    ],
    role: "Full-stack: FastAPI API tasarımı, WebSocket akışı, React dashboard, istasyon simülasyonu. TPS metriklerini kendim modeledim.",
    roleEn:
      "Full-stack: FastAPI API design, WebSocket stream, React dashboard, station simulation. I modeled the TPS metrics myself.",
    problem:
      "Hatta duruş olunca nedeni geç geliyor. OEE, darboğaz ve Andon ayrı yerlerde; operatör tek bakışta göremiyor.",
    problemEn:
      "When the line stops, the reason arrives late. OEE, bottleneck, and Andon live in different places.",
    solution:
      "Dijital ikiz mantığı: her istasyon canlı kart, grafikte SPC, darboğaz otomatik işaretleniyor. WebSocket ile saniyelik güncelleme.",
    solutionEn:
      "Digital twin approach: each station is a live card, SPC on chart, bottleneck auto-marked. Sub-second updates over WebSocket.",
    result:
      "Pres'ten PHEV'e cycle ve scrap tek panelde. GitHub'da açık; canlı demo henüz yok ama simülasyon verisiyle tam akış çalışıyor.",
    resultEn:
      "Cycle and scrap from Press to PHEV on one panel. Open on GitHub; no live demo yet but full flow runs on simulated data.",
    learnings:
      "OEE tek rakam değil — availability, performance, quality ayrı gösterilmeli. SPC grafiği olmadan 'kalite' kısmı boş kalıyor.",
    learningsEn:
      "OEE is not one number — availability, performance, quality should be shown separately. Without an SPC chart the 'quality' part feels empty.",
    features: [
      "6 istasyon OEE kartı",
      "SPC X-bar grafiği",
      "Darboğaz tespiti",
      "Andon durumu",
      "WebSocket canlı veri",
    ],
    featuresEn: [
      "6 station OEE cards",
      "SPC X-bar chart",
      "Bottleneck detection",
      "Andon status",
      "WebSocket live data",
    ],
    live: "",
    tags: ["Python", "FastAPI", "React", "WebSocket"],
    theme: "tmmt",
    image: "assets/projects/tmmt/dashboard.png",
    gallery: [
      "assets/projects/tmmt/dashboard.png",
      "assets/projects/tmmt/stations.png",
      "assets/projects/tmmt/oee-spc.png",
      "assets/projects/tmmt/kaizen.png",
    ],
    status: "github",
  },
  UniMan: {
    title: "UniMan",
    github: "uniman-app",
    device: "phone",
    description:
      "Üniversite öğrencileri için mobil uygulama: final hesabı, AGNO, ders programı, not ve hatırlatma. React Native / Expo.",
    descriptionEn:
      "A mobile app for university students: final target, GPA, schedule, notes, and reminders. React Native / Expo.",
    overview:
      "Web UniMan'ın mobil sürümü. Final hedefi, AGNO, haftalık program, notlar ve hatırlatmalar — veri telefonda SQLite'da kalır, sunucu yok.",
    overviewEn:
      "The mobile version of web UniMan. Final targets, GPA, weekly schedule, notes, and reminders — data stays on the phone in SQLite, no backend.",
    context:
      "Her dönem aynı soru: 'Finalden kaç alırsam geçerim?' Önce web UniMan çıktı. Telefonda bildirim, ders saati ve tek el kullanımı için aynı mantığı React Native ile yeniden yazdık.",
    contextEn:
      "Same question every term: 'What do I need on the final to pass?' Web UniMan came first. We rebuilt the same logic in React Native for notifications, class times, and one-handed use on a phone.",
    why:
      "Web sürüm tarayıcıdaydı; sınav hatırlatması ve dersten önce bildirim yoktu. Öğrenci aracı telefonda açılsın, veri telefonda kalsın, hesap web ile aynı formülü kullansın istedik.",
    whyEn:
      "The web version lived in the browser — no exam reminders, no pre-class notifications. We wanted the student tools on the phone, data on-device, and the same grade formula as the web app.",
    built:
      "Expo Router + Zustand + expo-sqlite. Campus Ink arayüz; alt sekme çubuğu. Ana sayfa bugünün derslerine odaklı; Hesap (Final + AGNO); Program (Pzt–Paz, ders hatırlatması); Notlar; Takip (erken sınav/ödev uyarısı + devamsızlık). Yerel bildirim; harf notu presetleri; JSON yedek.",
    builtEn:
      "Expo Router + Zustand + expo-sqlite. Campus Ink UI with a bottom tab bar. Home focused on today's classes; Calc (Final + GPA); Schedule (Mon–Sun, class reminders); Notes; Track (early exam/homework alerts + attendance). Local notifications; letter-grade presets; JSON backup.",
    audience:
      "Ön lisans ve lisans öğrencileri, özellikle vize/final ve AKTS ile çalışan okullar. Notunu, programını ve hatırlatmasını tek uygulamada tutmak isteyenler.",
    audienceEn:
      "Associate and undergraduate students, especially schools with midterm/final grading and ECTS. Anyone who wants grades, schedule, and reminders in one app.",
    audienceItems: [
      "1.–2. sınıf — final hedefi ve AGNO",
      "Ders programı tutan öğrenci",
      "Sınav/ödev unutmamak isteyen",
      "Devamsızlık hakkını sayan",
    ],
    audienceItemsEn: [
      "1st–2nd year — final target and GPA",
      "Students keeping a class schedule",
      "Exam/homework reminders",
      "Attendance limit tracking",
    ],
    role: "Mobil sürüm: arayüz, hesap mantığı (web ile aynı formül), SQLite ve yerel bildirimler. Expo / React Native.",
    roleEn:
      "Mobile version: UI, grade logic (same formula as the web app), SQLite, and local notifications. Expo / React Native.",
    problem:
      "Final hedefi Excel'de; program ayrı notta; sınav saati bildirimde yok. Web UniMan hesaplıyordu ama telefonda durmuyordu.",
    problemEn:
      "Final targets in Excel, schedule in another note, no exam notifications. Web UniMan could calculate — it just didn't live on the phone.",
    solution:
      "Beş sekmeli native uygulama. Ana sayfada sadece günün dersleri; Final ve AGNO aynı Hesap ekranında; program haftalık tekrarlı bildirim; not ve takip yerelde.",
    solutionEn:
      "A five-tab native app. Home shows today's classes only; Final and GPA share Calc; the schedule sets repeating weekly notifications; notes and tracking stay local.",
    result:
      "Kaynak: github.com/KeremAKDOGAN81/uniman-app (Expo, Android, paket com.uniman.app).",
    resultEn:
      "Source: github.com/KeremAKDOGAN81/uniman-app (Expo, Android, package com.uniman.app).",
    learnings:
      "Hesap formülünü UI'dan ayırmak (lib/finalGrade.ts, lib/gpa.ts) web ve mobilin aynı sonucu vermesini kolaylaştırdı. Bildirim izni bir kez; tarih yazmadan Bugün/Yarın seçmek yeterli.",
    learningsEn:
      "Keeping grade math out of the UI (lib/finalGrade.ts, lib/gpa.ts) made web and mobile return the same result. Notification permission once; Today/Tomorrow taps instead of typing a date.",
    features: [
      "Final hedefi + ek etkinlik ağırlığı",
      "AGNO: AKTS × harf, 4.00 ve 100'lük",
      "Haftalık program ve dersten önce bildirim",
      "Sınav/ödev hatırlatması",
      "Devamsızlık takibi",
      "Notlar, JSON yedek, açık/koyu tema",
    ],
    featuresEn: [
      "Final target + extra activity weights",
      "GPA: ECTS × letter grade, 4.00 and 100-point",
      "Weekly schedule and pre-class notifications",
      "Exam/homework reminders",
      "Attendance tracking",
      "Notes, JSON backup, light/dark theme",
    ],
    live: "https://keremakdogan81.github.io/UniMan/www",
    liveLabel: "Web sürümü",
    liveLabelEn: "Web version",
    tags: ["React Native", "Expo", "TypeScript", "SQLite"],
    theme: "uniman",
    image: "assets/projects/uniman/home.jpg",
    gallery: [
      "assets/projects/uniman/home.jpg",
      "assets/projects/uniman/schedule.jpg",
      "assets/projects/uniman/schedule-week.jpg",
      "assets/projects/uniman/calc-final.jpg",
      "assets/projects/uniman/calc-agno.jpg",
      "assets/projects/uniman/notes.jpg",
      "assets/projects/uniman/reminders.jpg",
      "assets/projects/uniman/attendance.jpg",
    ],
    status: "github",
  },
};

function githubRepoName(name) {
  return PROJECT_META[name]?.github || name;
}

function projectPageUrl(name) {
  return `project.html?p=${encodeURIComponent(name)}`;
}

function getProjectField(name, field, lang) {
  const meta = PROJECT_META[name];
  if (!meta) return "";
  if (lang === "en" && meta[`${field}En`]) return meta[`${field}En`];
  return meta[field] || meta[`${field}En`] || "";
}

function getProjectList(name, field, lang) {
  const meta = PROJECT_META[name];
  if (!meta) return [];
  const key = lang === "en" ? `${field}En` : field;
  return meta[key] || meta[`${field}En`] || meta[field] || [];
}

function getProjectFeatures(name, lang) {
  return getProjectList(name, "features", lang);
}
