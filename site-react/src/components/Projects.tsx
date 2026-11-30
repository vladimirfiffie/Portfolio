"use client";
import { useEffect, useState } from "react";
import { FocusCards, CardType } from "@/components/ui/focus-cards";

const flutterProjects = [
  {
    name: "Aster",
    category: "Commerce",
    description: "A full-featured Material 3 shopping experience.",
    tags: ["Flutter", "Material 3"],
    href: "https://github.com/vladimirfiffie/Aster",
    accent: "from-rose-500/30 via-orange-400/10 to-transparent",
    glow: "bg-rose-400",
    mark: "A",
  },
  {
    name: "MilePost",
    category: "Delivery",
    description: "Offline-first route tracking and proof of delivery.",
    tags: ["Flutter", "GPS", "Offline-first"],
    href: "https://github.com/vladimirfiffie/MilePost",
    accent: "from-emerald-500/30 via-teal-400/10 to-transparent",
    glow: "bg-emerald-400",
    mark: "M",
  },
  {
    name: "SecureNotes",
    category: "Privacy",
    description: "Encrypted notes protected by biometrics.",
    tags: ["Flutter", "Encryption", "Biometrics"],
    href: "https://github.com/vladimirfiffie/SecureNotes",
    accent: "from-violet-500/30 via-indigo-400/10 to-transparent",
    glow: "bg-violet-400",
    mark: "S",
  },
  {
    name: "Stride",
    category: "Mobile",
    description: "A cross-platform Flutter app built for everyday use.",
    tags: ["Flutter", "Dart", "Cross-platform"],
    href: "https://github.com/vladimirfiffie/Stride",
    accent: "from-sky-500/30 via-cyan-400/10 to-transparent",
    glow: "bg-sky-400",
    mark: "S",
  },
];

export default function Projects() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const syncTheme = () => setIsDarkMode(html.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const cards: CardType[] = [
    {
      name: "Pao'er Ship",
      role: "Game build — Python & hardware",
      description:
        "A Pygame take on Battleship built to run on a Raspberry Pi, with a custom hardware input loop.",
      tags: ["Python", "Pygame", "Raspberry Pi"],
      title: "View on GitHub",
      src: "/images/paoer-ship.jpg",
      ctaLink: "https://github.com/ponderrr/paoer_ship",
      aspect: "landscape",
    },
    {
      name: "Lion's Den Cinema",
      role: "Designed the web UI",
      description:
        "A cinema booking platform where I designed and built the web UI, from seat selection through checkout.",
      tags: ["React", "UI Design", "Booking"],
      title: "View on GitHub",
      src: "/images/lion-den-cinema.png",
      ctaLink: "https://github.com/ponderrr/lions-den-cinema",
      aspect: "landscape",
    },
    {
      name: "Smart Advisor",
      role: "Designed & built the frontend",
      description:
        "An AI-powered recommendation platform. I designed and built the entire frontend experience.",
      tags: ["Next.js", "TypeScript", "AI"],
      title: "Visit Website",
      src: isDarkMode
        ? "/images/SmartAdvisor-DM.png"
        : "/images/SmartAdvisor-LM.png",
      ctaLink: "https://smartadvisor.live/",
      aspect: "landscape",
    },
  ];

  const inProgressCards: CardType[] = [
    {
      name: "Airflow",
      role: "In progress — solo build",
      description:
        "A flight SaaS in progress, focused on scalable React architecture and high-performance UX design.",
      tags: ["React", "SaaS", "In Progress"],
      title: "View on GitHub",
      src: "/images/airflow-logo.png",
      ctaLink: "https://github.com/vladimirfiffie/Airflow",
      aspect: "landscape",
      fit: "contain",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full relative overflow-hidden py-14 sm:py-20 md:py-32 bg-background"
      aria-label="Featured projects"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2
          className="font-black text-center mb-10 sm:mb-14 md:mb-16 text-foreground tracking-tighter leading-none uppercase"
          style={{ fontSize: "clamp(1.8rem, 7vw, 5rem)" }}
        >
          Featured Projects<span className="text-primary">.</span>
        </h2>
      </div>

      <FocusCards cards={cards} defaultFit="cover" />

      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-8 sm:pt-28 md:pt-36">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-primary">
            Mobile Development
          </p>
          <h2
            className="font-black text-foreground tracking-tighter leading-none uppercase"
            style={{ fontSize: "clamp(1.8rem, 6vw, 4rem)" }}
          >
            Flutter Apps<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {flutterProjects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} on GitHub`}
              className="group flex min-h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <div
                className={`relative flex aspect-[4/5] items-end justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}
              >
                <div className="absolute left-5 top-5 text-[10px] font-black uppercase tracking-[0.18em] text-foreground/55">
                  {project.category}
                </div>

                <div className="mb-5 w-[68%] max-w-[220px] rounded-[2rem] border-[6px] border-foreground/90 bg-background p-2 shadow-2xl shadow-black/20 transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-foreground/15" />
                  <div className="flex aspect-[9/16] flex-col justify-between rounded-[1.35rem] bg-gradient-to-br from-secondary to-background p-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${project.glow} text-base font-black text-white shadow-lg`}
                    >
                      {project.mark}
                    </div>
                    <div>
                      <p className="text-sm font-black tracking-tight text-foreground">
                        {project.name}
                      </p>
                      <p className="mt-1 text-[9px] font-medium leading-relaxed text-muted-foreground">
                        Flutter application
                      </p>
                      <div className="mt-3 flex gap-1">
                        <span className={`h-1.5 w-9 rounded-full ${project.glow}`} />
                        <span className="h-1.5 w-5 rounded-full bg-foreground/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black tracking-tight text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-1 min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 text-sm text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary"
                  >
                    ↗
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="mt-20 sm:mt-28 md:mt-40">
          <h2
            className="font-black text-center mb-8 sm:mb-10 md:mb-12 text-foreground tracking-tighter leading-none uppercase"
            style={{ fontSize: "clamp(1.6rem, 6vw, 4rem)" }}
          >
            Building Now<span className="text-primary">...</span>
          </h2>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <FocusCards cards={inProgressCards} defaultFit="cover" />
      </div>
    </section>
  );
}
