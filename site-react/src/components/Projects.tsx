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
    accent: "from-rose-500/25 via-orange-400/10 to-transparent",
    glow: "bg-rose-400",
    mark: "A",
    preview: "Discover something\nyou’ll love",
    detail: "New arrivals  ·  24 items",
  },
  {
    name: "MilePost",
    category: "Delivery",
    description: "Offline-first route tracking and proof of delivery.",
    tags: ["Flutter", "GPS", "Offline-first"],
    href: "https://github.com/vladimirfiffie/MilePost",
    accent: "from-emerald-500/25 via-teal-400/10 to-transparent",
    glow: "bg-emerald-400",
    mark: "M",
    preview: "Today’s route",
    detail: "12 stops  ·  8 completed",
  },
  {
    name: "SecureNotes",
    category: "Privacy",
    description: "Encrypted notes protected by biometrics.",
    tags: ["Flutter", "Encryption", "Biometrics"],
    href: "https://github.com/vladimirfiffie/SecureNotes",
    accent: "from-violet-500/25 via-indigo-400/10 to-transparent",
    glow: "bg-violet-400",
    mark: "S",
    preview: "Personal notes",
    detail: "Locked and encrypted",
  },
  {
    name: "Stride",
    category: "Mobile",
    description: "A cross-platform Flutter app built for everyday use.",
    tags: ["Flutter", "Dart", "Cross-platform"],
    href: "https://github.com/vladimirfiffie/Stride",
    accent: "from-sky-500/25 via-cyan-400/10 to-transparent",
    glow: "bg-sky-400",
    mark: "S",
    preview: "Keep moving",
    detail: "Your progress, at a glance",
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

      <div className="max-w-6xl mx-auto px-4 pt-20 sm:px-8 sm:pt-28 md:pt-36">
        <div className="mb-8 flex flex-col items-center text-center sm:mb-12">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-primary">
            Built with Flutter
          </p>
          <h2
            className="font-black text-foreground tracking-tighter leading-none uppercase"
            style={{ fontSize: "clamp(1.8rem, 6vw, 4rem)" }}
          >
            Mobile Projects<span className="text-primary">.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
            A few apps I’ve been designing and building for mobile.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {flutterProjects.map((project, index) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} on GitHub`}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div
                className={`relative flex aspect-[1.15/1] items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}
              >
                <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-foreground/[0.07]" />
                <div className="absolute -right-2 -top-6 h-28 w-28 rounded-full border border-foreground/[0.07]" />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background/50 to-transparent" />

                {/* A lightweight app-preview placeholder until project screenshots are added. */}
                <div className="relative z-10 w-[min(48%,150px)] rounded-[1.6rem] border-[5px] border-foreground/90 bg-background p-2 shadow-2xl shadow-black/20 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-2deg]">
                  <div className="mb-3 flex items-center justify-between px-1 pt-1">
                    <span className="text-[7px] font-bold text-foreground/70">9:41</span>
                    <span className="h-1 w-6 rounded-full bg-foreground/20" />
                  </div>
                  <div className="flex aspect-[4/5] flex-col justify-between rounded-xl bg-gradient-to-br from-secondary to-background p-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${project.glow} text-sm font-black text-white shadow-lg`}>
                      {project.mark}
                    </div>
                    <div>
                      <p className="whitespace-pre-line text-[11px] font-black leading-tight tracking-tight text-foreground">
                        {project.preview}
                      </p>
                      <p className="mt-1 text-[7px] font-medium text-muted-foreground">
                        {project.detail}
                      </p>
                      <div className="mt-3 flex gap-1">
                        <span className={`h-1.5 w-8 rounded-full ${project.glow} opacity-80`} />
                        <span className="h-1.5 w-5 rounded-full bg-foreground/10" />
                        <span className="h-1.5 w-5 rounded-full bg-foreground/10" />
                      </div>
                    </div>
                  </div>
                  <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-foreground/20" />
                </div>

                <span className="absolute right-4 top-4 rounded-full border border-border/70 bg-background/80 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-muted-foreground backdrop-blur">
                  {project.category}
                </span>
                <span className="absolute bottom-3 left-4 text-[9px] font-black uppercase tracking-[0.18em] text-foreground/50">
                  0{index + 1} / 04
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black tracking-tight text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <span aria-hidden className="mt-1 text-sm text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary">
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
