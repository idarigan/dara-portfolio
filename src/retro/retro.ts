import "./retro.css";
import { translations } from "../translations";

/* =============================================
  DATA
  ============================================= */
type Lang = keyof typeof translations;

const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fa", label: "فارسی" },
  { code: "fr", label: "Français" },
];

const EMAIL = "idarigan@outlook.com";
const TELEGRAM_URL = "https://t.me/imodasaku";
const LANG_KEY = "retro-lang";

const SOCIAL_LINKS = [
  { url: "https://github.com/idarigan", label: "GitHub" },
  { url: "https://x.com/daracoder", label: "Twitter" },
  { url: "https://bsky.app/profile/idarigan", label: "Bluesky" },
];

const PROJECTS = [
  { key: "p1", repoUrl: "https://github.com/idarigan/begooyar" },
  { key: "p2", repoUrl: "https://github.com/idarigan/dara-ui" },
  { key: "p3", repoUrl: "https://github.com/idarigan/broken-paper" },
] as const;

const SKILLS = [
  "JavaScript ES6+",
  "TypeScript",
  "React/Vite",
  "Next",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
  "Python",
  "Django",
  "PostgreSQL",
  "MongoDB",
  "GraphQL",
  "Firebase",
  "Supabase",
];

const SECTIONS = ["home", "about", "projects", "contact"] as const;

/* =============================================
  HELPERS
  ============================================= */
function isLang(value: string | null): value is Lang {
  return value !== null && value in translations;
}

function getInitialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (isLang(saved)) return saved;
  } catch {
    return "en";
  }
  return "en";
}

const root = document.getElementById("root")!;
let lang = getInitialLang();

function tickClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;
  const locale = lang === "fa" ? "fa-IR" : lang;
  clock.textContent = new Date().toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function toggleStartMenu(open?: boolean) {
  const menu = document.getElementById("start-menu");
  const button = root.querySelector<HTMLButtonElement>("[data-start]");
  if (!menu || !button) return;
  const next = open ?? menu.hidden;
  menu.hidden = !next;
  button.classList.toggle("pressed", next);
  button.setAttribute("aria-expanded", String(next));
}

function setLang(next: Lang) {
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    // private mode, the url param still keeps it
  }
  history.replaceState(null, "", `?98&lang=${next}${window.location.hash}`);
  render();
}

/* =============================================
  RENDER
  ============================================= */
function render() {
  const t = translations[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "fa" ? "rtl" : "ltr";
  document.title = `${t.brand} 98`;

  const suffix = t.hero.greetingSuffix ? ` ${t.hero.greetingSuffix}` : "";

  const nav = SECTIONS.map(
    (id) => `<a class="tool" href="#${id}">${t.nav[id]}</a>`,
  ).join("");

  const projects = PROJECTS.map(({ key, repoUrl }) => {
    const project = t.projects[key];
    const tags = project.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");
    return `
      <article class="window mini">
        <div class="title-bar"><span class="title-text">${project.title}</span></div>
        <div class="mini-body">
          <p>${project.desc}</p>
          <div class="tags" dir="ltr">${tags}</div>
          <a class="btn" href="${repoUrl}" target="_blank" rel="noopener noreferrer">${t.projects.viewRepo}</a>
        </div>
      </article>`;
  }).join("");

  const skills = SKILLS.map((skill) => `<li>${skill}</li>`).join("");

  const socials = SOCIAL_LINKS.map(
    ({ url, label }) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`,
  ).join(" | ");

  const langItems = LANGS.map(
    ({ code, label }) => `
      <li>
        <button type="button" class="menu-item" data-lang="${code}">
          <span class="check">${code === lang ? "●" : ""}</span>${label}
        </button>
      </li>`,
  ).join("");

  root.innerHTML = `
    <div class="window main-window">
      <div class="title-bar">
        <span class="title-text"><span class="app-icon">D</span>${t.brand} 98</span>
        <div class="title-buttons" dir="ltr">
          <span class="tb" aria-hidden="true">_</span>
          <span class="tb" aria-hidden="true">□</span>
          <a class="tb close" href="./" aria-label="${t.retro.back}">×</a>
        </div>
      </div>

      <nav class="toolbar">${nav}</nav>
      <div class="address"><span class="field" dir="ltr">${decodeURI(window.location.href)}</span></div>

      <main class="page">
        <section id="home" class="hero">
          <p class="label">${t.hero.role}</p>
          <h1>${t.hero.greetingPrefix} <b>${t.hero.name}</b>${suffix}</h1>
          <p class="tagline">${t.hero.tagline}</p>
          <div class="actions">
            <a class="btn default" href="#projects">${t.hero.viewWork}</a>
            <a class="btn" href="#contact">${t.hero.contactMe}</a>
          </div>
          <div class="marquee" dir="ltr"><span>★ ${SKILLS.join(" ★ ")} ★</span></div>
        </section>

        <fieldset id="about" class="group">
          <legend>${t.about.title}</legend>
          <div class="about">
            <div class="avatar">${t.about.initials}</div>
            <div>
              <p>${t.about.bio1}</p>
              <p>${t.about.bio2}</p>
            </div>
          </div>
        </fieldset>

        <fieldset id="projects" class="group">
          <legend>${t.projects.title}</legend>
          <div class="grid">${projects}</div>
        </fieldset>

        <fieldset id="skills" class="group">
          <legend>${t.skills.title}</legend>
          <ul class="listbox" dir="ltr">${skills}</ul>
        </fieldset>

        <fieldset id="contact" class="group contact">
          <legend>${t.contact.title}</legend>
          <p>${t.contact.subtitle}</p>
          <p class="email">
            ${t.contact.emailLabel}: <a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>
          </p>
          <div class="actions">
            <a class="btn default" href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">${t.contact.sendMessage}</a>
            <a class="btn" href="mailto:${EMAIL}">${t.contact.sendDirectEmail}</a>
          </div>
          <p class="socials" dir="ltr">${socials}</p>
        </fieldset>
      </main>

      <div class="status-bar">
        <span class="panel">${t.footer.copyright}</span>
        <span class="panel">🗿</span>
      </div>
    </div>

    <div class="taskbar">
      <button type="button" class="start" data-start aria-expanded="false">
        <span class="start-logo">D</span>${t.retro.start}
      </button>
      <a class="task" href="#home"><span class="app-icon">D</span>${t.brand}</a>
      <div class="tray"><span id="clock"></span></div>
    </div>

    <div class="start-menu" id="start-menu" hidden>
      <div class="start-side"><span>${t.brand} <b>98</b></span></div>
      <ul>
        ${langItems}
        <li class="sep" role="separator"></li>
        <li><a class="menu-item" href="./"><span class="check"></span>${t.retro.back}</a></li>
      </ul>
    </div>`;

  tickClock();
}

/* =============================================
  EVENTS
  ============================================= */
root.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;

  const langButton = target.closest<HTMLElement>("[data-lang]");
  if (langButton && isLang(langButton.dataset.lang ?? null)) {
    setLang(langButton.dataset.lang as Lang);
    return;
  }

  if (target.closest("[data-start]")) {
    toggleStartMenu();
    return;
  }

  if (!target.closest("#start-menu")) toggleStartMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") toggleStartMenu(false);
});

setInterval(tickClock, 15000);
render();
