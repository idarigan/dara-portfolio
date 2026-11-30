import { useCallback, useEffect, useState } from "react";
import {
  Navbar,
  ThemeProvider,
  ThemeChanger,
  I18nProvider,
  LanguageChanger,
  useI18n,
  Card,
  Badge,
  Button,
  Avatar,
  ScrollReveal,
  SocialMedia,
  AuroraBlobs,
  Rain,
  useScrollReveal,
  BackToTop,
  useToast,
  ToastProvider,
} from "dara-ui";
import type { NavLink } from "dara-ui";
import { translations } from "./translations";

/* =============================================
  DATA
  ============================================= */
const SOCIAL_LINKS = [
  { platform: "github", url: "https://github.com/idarigan", label: "GitHub" },
  { platform: "twitter", url: "https://x.com/daracoder", label: "Twitter" },
  {
    platform: "bluesky",
    url: "https://bsky.app/profile/idarigan",
    label: "Bluesky",
  },
];

const PROJECTS = [
  {
    id: "202601",
    titleKey: "projects.p1.title",
    descKey: "projects.p1.desc",
    tagKeys: ["projects.p1.tags.0", "projects.p1.tags.1"],
    color: "primary" as const,
    repoUrl: "https://github.com/idarigan/begooyar",
  },
  {
    id: "202602",
    titleKey: "projects.p2.title",
    descKey: "projects.p2.desc",
    tagKeys: ["projects.p2.tags.0", "projects.p2.tags.1", "projects.p2.tags.2"],
    color: "primary" as const,
    repoUrl: "https://github.com/idarigan/dara-ui",
  },
  {
    id: "202603",
    titleKey: "projects.p3.title",
    descKey: "projects.p3.desc",
    tagKeys: ["projects.p3.tags.0", "projects.p3.tags.1"],
    color: "primary" as const,
    repoUrl: "https://github.com/idarigan/broken-paper",
  },
];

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

const RETRO_HINT_KEY = "retro-hint";

/* =============================================
  HELPERS
  ============================================= */
type NavigatorExtras = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
  userAgentData?: {
    getHighEntropyValues(
      hints: string[],
    ): Promise<{ platform?: string; platformVersion?: string }>;
  };
};

function lookup(lang: string, path: string): string {
  const parts = path.split(".");
  let node: unknown = (translations as Record<string, unknown>)[lang];
  for (const part of parts) {
    if (node == null) return path;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : path;
}

function retroHref(language: string): string {
  return `98/${language === "en" ? "index" : language}.html`;
}

function versionOf(ua: string, pattern: RegExp): number | null {
  const match = ua.match(pattern);
  return match ? parseFloat(match[1]) : null;
}

function isOldSystem(): boolean {
  const ua = navigator.userAgent;
  if (/Windows Phone|BlackBerry|BB10|KAIOS|Symbian|Opera Mini/i.test(ua)) {
    return true;
  }

  const android = versionOf(ua, /Android (\d+(?:\.\d+)?)/);
  if (android !== null) return android < 9;

  const ios = versionOf(ua, /(?:iPhone|iPad|iPod).*? OS (\d+)_/);
  if (ios !== null) return ios < 12;

  const windows = versionOf(ua, /Windows NT (\d+\.\d+)/);
  if (windows !== null) return windows < 10;

  const mac = ua.match(/Mac OS X (\d+)[._](\d+)/);
  if (mac) return Number(mac[1]) === 10 && Number(mac[2]) < 14;

  return false;
}

async function isOldSystemByHints(): Promise<boolean> {
  const data = (navigator as NavigatorExtras).userAgentData;
  if (!data) return false;
  try {
    const { platform = "", platformVersion = "" } =
      await data.getHighEntropyValues(["platformVersion"]);
    const [major, minor] = platformVersion.split(".").map(Number);
    if (Number.isNaN(major)) return false;
    if (platform === "Android") return major < 9;
    if (platform === "Windows") return major < 1;
    if (platform === "macOS") return major === 10 && minor < 14;
    return false;
  } catch {
    return false;
  }
}

function isWeakDevice(): boolean {
  if (isOldSystem()) return true;
  const nav = navigator as NavigatorExtras;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return true;
  if (nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 2) return true;
  if (nav.connection?.saveData) return true;
  return /2g/.test(nav.connection?.effectiveType ?? "");
}

function retroHintSeen(): boolean {
  try {
    return sessionStorage.getItem(RETRO_HINT_KEY) === "1";
  } catch {
    return false;
  }
}

function markRetroHintSeen() {
  try {
    sessionStorage.setItem(RETRO_HINT_KEY, "1");
  } catch {
    return;
  }
}

/* =============================================
  SECTIONS
  ============================================= */
function HeroSection() {
  const { t } = useI18n();
  return (
    <section
      id="home"
      className="min-h-screen flex items-start justify-center px-6 pt-56"
    >
      <div className="max-w-3xl w-full text-center -mt-6">
        <ScrollReveal animation="fade-up">
          <span className="section-label block mb-4">{t("hero.role")}</span>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={80}>
          <h1 className="font-heading text-5xl md:text-7xl mb-6 tracking-tight leading-[1.1] text-[var(--color-text-secondary)]">
            {t("hero.greetingPrefix")}{" "}
            <span className="font-bold text-gradient-hero">
              {t("hero.name")}
            </span>
            {t("hero.greetingSuffix") && <> {t("hero.greetingSuffix")}</>}
          </h1>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={160}>
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed mb-8">
            {t("hero.tagline")}
          </p>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={240}>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              variant="primary"
              glow="primary"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("hero.viewWork")}
            </Button>
            <Button
              variant="glass"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("hero.contactMe")}
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function AboutSection() {
  const { t } = useI18n();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <ScrollReveal animation="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8 text-center">
            {t("about.title")}
          </h2>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={120}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex justify-center md:justify-start">
              <Avatar
                size="hero"
                fallbackText={t("about.initials")}
                glow="primary"
                bordered
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-4">
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                {t("about.bio1")}
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                {t("about.bio2")}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const { t, language } = useI18n();
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal animation="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">
            {t("projects.title")}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ScrollReveal key={project.id} animation="fade-up" delay={i * 120}>
              <Card float glow={project.color} className="h-full">
                <div className="flex flex-col gap-3 h-full">
                  <h3 className="font-heading text-xl font-bold">
                    {t(project.titleKey)}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed flex-1">
                    {t(project.descKey)}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.tagKeys.map((tagKey) => (
                      <Badge key={tagKey} variant="secondary" size="sm" outline>
                        {lookup(language, tagKey)}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-3">
                    <Button
                      as="a"
                      href={project.repoUrl}
                      variant="outline"
                      size="sm"
                      fullWidth
                    >
                      {t("projects.viewRepo")}
                    </Button>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const { t } = useI18n();
  return (
    <section id="skills" className="my-24 px-6">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal animation="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">
            {t("skills.title")}
          </h2>
        </ScrollReveal>

        <div className="flex flex-wrap gap-3 justify-center">
          {SKILLS.map((skill, i) => (
            <ScrollReveal key={skill} animation="zoom-in" delay={i * 60}>
              <Badge variant="primary" size="lg" glow>
                {skill}
              </Badge>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================================
   CONTACT  (with ToastProvider feedback)
   ============================================= */
function ContactSection() {
  const { t } = useI18n();
  const toast = useToast();

  const email = "idarigan@outlook.com";

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success(t("contact.toastCopied") ?? "Email copied to clipboard.");
    } catch {
      toast.error(t("contact.toastCopyFailed") ?? "Could not copy email.");
    }
  }, [toast, t]);

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <ScrollReveal animation="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            {t("contact.title")}
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-8 leading-relaxed">
            {t("contact.subtitle")}
          </p>
          <Card variant="solid" padding="lg" glow="primary">
            <div className="flex flex-col gap-4 items-center">
              <span className="font-mono text-sm text-[var(--color-text-tertiary)]">
                {t("contact.emailLabel")}
              </span>
              <a
                href={`mailto:${email}`}
                className="font-heading text-2xl md:text-3xl font-bold text-[var(--color-primary)] hover:underline transition-colors"
                dir="ltr"
              >
                {email}
              </a>
              <div className="flex flex-wrap gap-3 justify-center mt-2">
                <Button
                  variant="primary"
                  glow="primary"
                  onClick={() => {
                    window.open("https://t.me/imodasaku", "_blank");
                  }}
                >
                  {t("contact.sendMessage")}
                </Button>
                <Button variant="glass" onClick={copyEmail}>
                  {t("contact.sendDirectEmail")}
                </Button>
              </div>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-[var(--color-border-primary)] py-8 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--color-text-tertiary)]">
          {t("footer.copyright")}
        </p>
        <p className="text-sm text-[var(--color-text-tertiary)]">
          {t("footer.builtWith")}
        </p>
      </div>
    </footer>
  );
}

function RetroButton() {
  const { t, language } = useI18n();
  return (
    <span title={t("retro.suggest")} className="inline-flex">
      <Button
        as="a"
        href={retroHref(language)}
        variant="glass"
        size="sm"
        className="h-8! w-8! min-w-0! rounded-full! p-0! font-mono text-[11px] font-bold"
      >
        98
      </Button>
    </span>
  );
}

function RetroHint() {
  const { t, language } = useI18n();
  const [weak, setWeak] = useState(isWeakDevice);
  const [seen] = useState(retroHintSeen);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(seen);

  const close = useCallback(() => {
    setVisible(false);
    setTimeout(() => setDone(true), 700);
  }, []);

  useEffect(() => {
    if (seen || weak) return;
    let active = true;
    isOldSystemByHints().then((old) => {
      if (active && old) setWeak(true);
    });
    return () => {
      active = false;
    };
  }, [seen, weak]);

  useEffect(() => {
    if (seen) return;
    const show = setTimeout(
      () => {
        setVisible(true);
        markRetroHintSeen();
      },
      weak ? 1500 : 2500,
    );
    if (weak) return () => clearTimeout(show);
    const hide = setTimeout(() => setVisible(false), 10500);
    const remove = setTimeout(() => setDone(true), 11200);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, [seen, weak]);

  if (done) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-2xl border bg-[var(--color-bg-primary)]/80 py-2 ps-2 pe-3 shadow-lg backdrop-blur-md transition-all duration-700 ${
        weak
          ? "border-[var(--color-primary)]"
          : "border-[var(--color-border-primary)]"
      } ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <Button
        as="a"
        href={retroHref(language)}
        variant="glass"
        glow="primary"
        size="sm"
      >
        <span className="font-mono font-bold tracking-widest">98</span>
      </Button>
      <span className="max-w-[13rem] text-xs leading-snug text-[var(--color-text-secondary)]">
        {weak ? t("retro.weak") : t("retro.suggest")}
      </span>
      {weak && (
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          ×
        </button>
      )}
    </div>
  );
}

/* =============================================
  APP CONTENT
  ============================================= */
function AppContent() {
  const { t, language } = useI18n();

  useEffect(() => {
    const dir = language === "fa" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", language);
  }, [language]);

  const navLinks: NavLink[] = [
    { label: t("nav.home"), href: "#home" },
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.projects"), href: "#projects" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  return (
    <>
      <AuroraBlobs />
      <BackToTop />
      <Rain lightning count={100} opacity={0.3} />

      <Navbar
        brand={
          <span
            className="font-heading font-bold text-lg tracking-tight"
            style={{
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {t("brand")}
          </span>
        }
        links={navLinks}
        scrollSpy
        scrollSpyOffset={140}
        showSearch={false}
        showLanguageChanger
        languageChanger={<LanguageChanger iconOnly size="sm" />}
        languageChangerMobile={
          <LanguageChanger iconOnly size="sm" openUpward />
        }
        showThemeChanger
        themeChanger={
          <div className="flex items-center gap-2">
            <RetroButton />
            <ThemeChanger iconOnly size="sm" />
          </div>
        }
        themeChangerMobile={
          <div className="flex items-center gap-2">
            <RetroButton />
            <ThemeChanger iconOnly size="sm" openUpward />
          </div>
        }
      />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />

      <SocialMedia
        links={SOCIAL_LINKS}
        position="left"
        size="md"
        showLabels={false}
        verticalOffset="50%"
      />

      <RetroHint />
    </>
  );
}

/* =============================================
  APP WITH PROVIDERS
  ============================================= */
function App() {
  return (
    <ToastProvider>
      <I18nProvider translations={translations} defaultLanguage="en">
        <ThemeProvider defaultTheme="nightfall">
          <AppContent />
        </ThemeProvider>
      </I18nProvider>
    </ToastProvider>
  );
}

export default App;
