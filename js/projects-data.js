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
    description:
      "Üniversite öğrencileri için hedef not, devamsızlık ve dönem ortalaması. Sade arayüz, hızlı hesap.",
    descriptionEn:
      "Target grades, attendance, and GPA for university students. Simple UI, fast calculations.",
    overview:
      "Üniversite öğrencileri için not hesaplama ve dönem takibi. Finalden kaç almalıyım sorusuna anında cevap — Excel'e gerek yok.",
    overviewEn:
      "Grade calculator and semester tracking for university students. Instant answer to 'what do I need on the final?' — no Excel needed.",
    context:
      "Her dönem aynı soru: 'Finalden kaç alırsam geçerim?' Excel'de formül kurmak, vize ağırlığını unutmak, farklı dersler için tekrar tekrar yapmak... Kendim de yaşadım, arkadaşlarım da. UniMan bunun için çıktı.",
    contextEn:
      "Same question every term: 'What do I need on the final to pass?' Building formulas in Excel, forgetting midterm weight, doing it again for each course... I lived it, my friends too. That's why UniMan exists.",
    why:
      "Öğrenci araçları ya çok karmaşık ya reklam dolu. Ben sade istedim: aç, notunu gir, cevabı gör, kapat. Ders programı da aynı uygulamada olsun — iki ayrı uygulama taşımasın.",
    whyEn:
      "Student tools are either too complex or ad-heavy. I wanted simple: open, enter grades, see the answer, close. Schedule in the same app — no juggling two apps.",
    built:
      "Vize/final hedef hesaplayıcı, devamsızlık takibi, dönem ortalaması (GPA), gün gün ders programı. Carousel ile hızlı araç geçişi. Vanilla JS, GitHub Pages deploy, mobil uyumlu layout.",
    builtEn:
      "Midterm/final target calculator, attendance tracking, semester GPA, day-by-day class schedule. Quick tools via carousel. Vanilla JS, GitHub Pages deploy, mobile-friendly layout.",
    audience:
      "Ön lisans ve lisans öğrencileri, özellikle vize/final sistemiyle çalışan okullar. Not takibi yapmak isteyen ama Excel kurmak istemeyen herkes.",
    audienceEn:
      "Associate and undergraduate students, especially schools with midterm/final grading. Anyone who wants grade tracking without setting up Excel.",
    audienceItems: [
      "1.–2. sınıf öğrencisi — geçme barajı hesabı",
      "Çalışan öğrenci — hızlı, sade arayüz",
      "Yeni kayıt — ders programı tutmak",
      "Arkadaş grubu — aynı formülü paylaşmak",
    ],
    audienceItemsEn: [
      "1st–2nd year student — pass threshold calc",
      "Working student — fast, simple UI",
      "Freshman — keep a class schedule",
      "Friend group — share the same formula",
    ],
    role: "Solo: ihtiyaç analizi (kendi deneyimim + arkadaş geri bildirimi), UI/UX, tüm frontend, GitHub Pages yayını.",
    roleEn:
      "Solo: needs analysis (my experience + friend feedback), UI/UX, all frontend, GitHub Pages release.",
    problem:
      "Final hedefi her dönem Excel'de sıfırdan. Formül hatası, yanlış ağırlık, dağınık ders programı.",
    problemEn:
      "Final target rebuilt in Excel every term. Formula mistakes, wrong weights, scattered schedule.",
    solution:
      "Tek sayfa, carousel araçlar, Türkçe arayüz. Hesap anında; veri tarayıcıda, sunucu gerekmez.",
    solutionEn:
      "One page, carousel tools, Turkish UI. Instant calculation; data in browser, no server needed.",
    result:
      "GitHub Pages'te canlı. Sınıftan geri bildirim aldım; vize/final modülü en çok kullanılan kısım.",
    resultEn:
      "Live on GitHub Pages. Got feedback from classmates; midterm/final module is the most used part.",
    learnings:
      "Öğrenci uygulamasında en önemli şey hız — üç tıklamadan fazla olmamalı. Görsel süs değil, okunaklı rakam.",
    learningsEn:
      "In a student app, speed matters most — no more than three taps. Not visual fluff; readable numbers.",
    features: [
      "Vize/final hedef hesabı",
      "Ders programı",
      "GPA / devamsızlık",
      "Mobil uyumlu UI",
      "GitHub Pages deploy",
    ],
    featuresEn: [
      "Midterm/final target calc",
      "Class schedule",
      "GPA / attendance",
      "Mobile-friendly UI",
      "GitHub Pages deploy",
    ],
    live: "https://keremakdogan81.github.io/UniMan/www",
    tags: ["JavaScript", "GPA", "Student App"],
    theme: "uniman",
    image: "assets/projects/uniman/home.png",
    gallery: [
      "assets/projects/uniman/home.png",
      "assets/projects/uniman/grades.png",
      "assets/projects/uniman/attendance.png",
      "assets/projects/uniman/gpa.png",
      "assets/projects/uniman/notes.png",
      "assets/projects/uniman/pomodoro.png",
    ],
    status: "live",
  },
};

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
