"use client";

import { useState, MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  FileText,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  Layers3,
  Terminal,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

const CODEFORCES_URL = "https://codeforces.com/profile/barmons793";
const CODECHEF_URL = "https://www.codechef.com/users/drove_whirl_53";
// File placed at public/Sagor_Frontend.pdf opens in a new tab at /Sagor_Frontend.pdf
const CV_URL = "/Sagor_Frontend.pdf";

const CONTAINER_CLASS = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10";

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.48 9.25 8.48 8.62C8.47 7.98 8 7.49 7.25 7.49C6.5 7.49 6 7.98 6 8.62C6 9.25 6.48 9.76 7.22 9.76H7.23ZM18 17.34V13.59C18 11.58 16.93 10.65 15.5 10.65C14.35 10.65 13.84 11.28 13.55 11.73V10.67H11.33C11.36 11.28 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.56 13.22 13.62 13.08C13.78 12.68 14.15 12.27 14.77 12.27C15.58 12.27 15.88 12.89 15.88 13.79V17.34H18Z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.23-.37a9.84 9.84 0 0 1-1.51-5.23c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.89a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.87 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    title: "Book Vibe",
    description:
      "A modern book discovery application where users can explore books, manage reading lists and organize their wishlist.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/sagor14x-debug/Book-Vibe",
    liveLink: "https://book-vibe-alpha.vercel.app/",
    category: "Web Application",
  },
  {
    number: "02",
    title: "React Projects",
    description:
      "A collection of React development projects demonstrating component-based architecture and frontend development skills.",
    tech: ["React", "JavaScript", "CSS"],
    github: "https://github.com/sagor14x-debug/react-project",
    liveLink: "https://dev-stack-builder-stackify.netlify.app/",
    category: "Frontend Development",
  },
  {
    number: "03",
    title: "BPL-DREAM-11",
    description:
      "A fantasy cricket team-building web app inspired by BPL where users can browse players, manage budgets, and build their XI.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/sagor14x-debug/BPL-DREAM-11",
    liveLink: "https://bpl-dream-11-ten.vercel.app/",
    category: "Web Application",
  },
];

const skills = [
  { name: "HTML5", level: "Frontend" },
  { name: "CSS3", level: "Frontend" },
  { name: "JavaScript", level: "Language" },
  { name: "ES6", level: "JavaScript" },
  { name: "TypeScript", level: "Language" },
  { name: "React.js", level: "Frontend" },
  { name: "Next.js", level: "Framework" },
  { name: "Tailwind CSS", level: "Styling" },
  { name: "Frontend Development", level: "Specialization" },
  { name: "Problem Solving", level: "DSA / CP" },
  { name: "C", level: "Programming" },
  { name: "C++", level: "Programming" },
  { name: "Git & GitHub", level: "Tools" },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);

    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const headerOffset = 72; // Fixed navbar height
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: Math.max(offsetPosition, 0),
        behavior: "smooth",
      });

      // Keep URL hash synced
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50 w-full border-b
      border-[var(--border)] bg-[var(--background)]/95
      backdrop-blur-xl"
    >
      <nav
        className={`${CONTAINER_CLASS} flex items-center
        justify-between gap-4 py-3.5 lg:py-4`}
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="shrink-0 text-lg font-black tracking-tighter sm:text-xl"
        >
          SAGOR<span className="text-indigo-500">.</span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-7 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-[var(--muted)]
                transition hover:text-indigo-500"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Actions: CV + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5
              rounded-lg border border-[var(--border)] px-3 py-1.5
              text-xs font-semibold transition hover:border-indigo-500
              hover:text-indigo-500 sm:text-sm"
          >
            <FileText size={15} />
            <span>View CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="relative z-50 inline-flex h-9 w-9 items-center justify-center
              rounded-lg border border-[var(--border)] text-[var(--muted)]
              transition hover:border-indigo-500 hover:text-indigo-500 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu - Instant, reliable tap targets */}
      {menuOpen && (
        <div
          className="relative z-50 border-t border-[var(--border)]
          bg-[var(--background)] shadow-xl md:hidden"
        >
          <div className={`${CONTAINER_CLASS} flex flex-col gap-1 py-4`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block w-full cursor-pointer rounded-xl px-4 py-3
                  text-left text-base font-medium text-[var(--muted)]
                  transition active:bg-indigo-500/20
                  hover:bg-indigo-500/10 hover:text-indigo-500"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-8 sm:mb-12">
      <p
        className="mb-2 text-xs font-bold uppercase
        tracking-[0.25em] text-indigo-500 sm:mb-2.5 sm:text-sm"
      >
        {label}
      </p>
      <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center
        overflow-x-clip pb-16 pt-24 lg:pt-28"
    >
      <div
        className="pointer-events-none absolute left-1/2
        top-1/2 -z-10 h-[280px] w-[280px]
        -translate-x-1/2 -translate-y-1/2 rounded-full
        bg-indigo-600/10 blur-[110px] sm:h-[500px] sm:w-[500px]"
      />

      <div
        className={`${CONTAINER_CLASS} grid items-center
        gap-12 lg:grid-cols-2 lg:gap-16`}
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="min-w-0 text-center lg:text-left"
        >
          <div
            className="mb-6 inline-flex max-w-full items-center gap-2
            rounded-full border border-[var(--border)]
            px-3.5 py-2 text-[11px] text-[var(--muted)] sm:mb-7 sm:px-4 sm:text-sm"
          >
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
            <span className="truncate sm:whitespace-normal">
              Junior Frontend Developer, Problem Solver & CSE Student
            </span>
          </div>

          <h1
            className="text-4xl font-black leading-[1.08]
            tracking-tighter sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m
            <br />
            <span className="gradient-text">Sagor Barmon.</span>
          </h1>

          <h2 className="mt-5 text-lg font-semibold sm:mt-6 sm:text-2xl">
            Building responsive web apps
            <span className="text-indigo-500"> with code.</span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-7
            text-[var(--muted)] sm:mt-5 sm:text-base sm:leading-8 lg:mx-0"
          >
            CSE student developing responsive web applications with Next.js,
            React, TypeScript and solving problems.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2
                rounded-xl bg-indigo-600 px-5 py-3
                text-sm font-semibold text-white transition
                hover:-translate-y-1 hover:bg-indigo-500 sm:px-6 sm:py-3.5 sm:text-base"
            >
              Explore Projects <ArrowUpRight size={18} />
            </a>

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
                rounded-xl border border-indigo-500/50
                bg-indigo-500/10 px-5 py-3 text-sm font-semibold
                transition hover:border-indigo-500 hover:bg-indigo-500/20
                sm:px-6 sm:py-3.5 sm:text-base"
            >
              <FileText size={18} /> View CV
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2
                rounded-xl border border-[var(--border)]
                px-5 py-3 text-sm font-semibold transition
                hover:border-indigo-500 sm:px-6 sm:py-3.5 sm:text-base"
            >
              Contact Me <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10 sm:gap-4 lg:justify-start">
            <a
              href="https://github.com/sagor14x-debug"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[var(--muted)] transition hover:text-indigo-500"
            >
              <Code2 size={22} />
            </a>

            <a
              href="https://linkedin.com/in/sagor-barmon-513135430/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[var(--muted)] transition hover:text-indigo-500"
            >
              <LinkedInIcon size={22} />
            </a>

            <a
              href={CODEFORCES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--border)]
                px-3 py-1.5 text-xs font-semibold
                text-[var(--muted)] transition
                hover:border-indigo-500 hover:text-indigo-500"
            >
              Codeforces
            </a>

            <a
              href={CODECHEF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--border)]
                px-3 py-1.5 text-xs font-semibold
                text-[var(--muted)] transition
                hover:border-indigo-500 hover:text-indigo-500"
            >
              CodeChef
            </a>

            <a
              href="#contact"
              aria-label="Contact"
              className="text-[var(--muted)] transition hover:text-indigo-500"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="scene relative mx-auto flex h-[300px]
            w-full max-w-[320px] items-center justify-center
            sm:h-[440px] sm:max-w-[460px] lg:h-[500px] lg:max-w-[480px]"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div
            className="hero-core relative z-10 flex h-44 w-44
              overflow-hidden rounded-full border-2 border-indigo-500/50
              bg-slate-950 shadow-2xl ring-4 ring-indigo-500/20
              sm:h-64 sm:w-64"
          >
            <Image
              src="/images/profile.jpeg"
              alt="Sagor Barmon"
              fill
              sizes="(max-width: 640px) 176px, 256px"
              className="scale-125 object-cover object-[50%_30%]"
              priority
            />

            <div
              className="core-content pointer-events-none relative z-10 mt-auto flex w-full
                flex-col items-center bg-gradient-to-t from-slate-950/90
                via-slate-950/35 to-transparent pb-3 pt-6 text-white"
            >
              <span className="text-xs font-black tracking-wider sm:text-sm">
                {"<DEV />"}
              </span>
              <span className="mt-0.5 text-[10px] tracking-[0.2em] text-indigo-300">
                SAGOR BARMON
              </span>
            </div>
          </div>

          <div className="floating-card card-one">
            <Code2 size={18} />
            <span>React.js</span>
          </div>

          <div className="floating-card card-two">
            <Terminal size={18} />
            <span>Next.js</span>
          </div>

          <div className="floating-card card-three">
            <Layers3 size={18} />
            <span>TypeScript</span>
          </div>

          <div className="floating-dot dot-one" />
          <div className="floating-dot dot-two" />
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2
          -translate-x-1/2 animate-bounce text-[var(--muted)]"
        aria-label="Scroll to about"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className={`${CONTAINER_CLASS} scroll-mt-20 py-14 sm:py-20 lg:py-24`}
    >
      <SectionHeading label="Introduction" title="About Me." />

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="rounded-3xl border border-[var(--border)]
            bg-[var(--card)] p-6 sm:p-8"
        >
          <Sparkles className="mb-5 text-indigo-500" size={32} />

          <h3 className="mb-4 text-xl font-bold sm:text-2xl">
            Passionate about technology.
          </h3>

          <p className="text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            I&apos;m Sagor Barmon, a Computer Science and Engineering student at
            Northern University Bangladesh developing responsive web
            applications with React, TypeScript, and modern frontend tools while
            learning Next.js.
          </p>

          <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            I have solved 300+ programming problems on CodeChef and am seeking a
            Junior Frontend Developer Internship where I can contribute to
            real-world projects and grow as a software developer.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-5">
          <div
            className="rounded-3xl border border-[var(--border)]
            bg-[var(--card)] p-5 sm:p-7"
          >
            <GraduationCap className="mb-3.5 text-indigo-500" size={28} />
            <h3 className="text-lg font-bold">Education</h3>
            <p className="mt-1.5 text-sm text-[var(--muted)] sm:text-base">
              B.Sc. in Computer Science & Engineering
            </p>
            <p className="mt-1 text-xs text-indigo-500 sm:text-sm">
              Northern University Bangladesh · Expected Graduation: 2029
            </p>
          </div>

          <div
            className="rounded-3xl border border-[var(--border)]
            bg-[var(--card)] p-5 sm:p-7"
          >
            <MapPin className="mb-3.5 text-indigo-500" size={28} />
            <h3 className="text-lg font-bold">Location</h3>
            <p className="mt-1.5 text-sm text-[var(--muted)] sm:text-base">
              Dhaka, Bangladesh
            </p>
          </div>

          <div
            className="rounded-3xl border border-[var(--border)]
            bg-[var(--card)] p-5 sm:p-7"
          >
            <Code2 className="mb-3.5 text-indigo-500" size={28} />
            <h3 className="text-lg font-bold">Main Focus</h3>
            <p className="mt-1.5 text-sm text-[var(--muted)] sm:text-base">
              Frontend Development · Problem Solving
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className={`${CONTAINER_CLASS} scroll-mt-20 py-14 sm:py-20 lg:py-24`}
    >
      <SectionHeading label="My Expertise" title="Tech Stack." />

      <p className="mb-8 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:mb-9 sm:text-base sm:leading-8">
        Technologies and tools I&apos;m currently learning and using to build
        modern web applications.
      </p>

      <div
        className="grid grid-cols-2 gap-3
        sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: index * 0.04 }}
            className="group rounded-2xl border
              border-[var(--border)] bg-[var(--card)]
              p-4 transition duration-300
              hover:-translate-y-2 hover:border-indigo-500 sm:p-6"
          >
            <Code2
              className="mb-3 text-indigo-500
              transition group-hover:scale-110 sm:mb-5"
              size={24}
            />

            <h3 className="text-sm font-bold sm:text-base">{skill.name}</h3>
            <p className="mt-1 text-xs text-[var(--muted)] sm:mt-1.5">{skill.level}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className={`${CONTAINER_CLASS} scroll-mt-20 py-14 sm:py-20 lg:py-24`}
    >
      <SectionHeading label="My Work" title="Featured Projects." />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {projects.map((project, index) => {
          const targetUrl = project.liveLink || project.github;

          return (
            <motion.a
              key={project.number}
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.12 }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl
                border border-[var(--border)]
                bg-[var(--card)] transition duration-300
                hover:-translate-y-2 hover:border-indigo-500"
            >
              <div
                className="project-visual relative flex h-44
                items-center justify-center overflow-hidden sm:h-52"
              >
                <div
                  className="project-icon transition duration-500
                  group-hover:scale-125 group-hover:rotate-6"
                >
                  {project.number === "01" ? (
                    <Layers3 size={64} />
                  ) : (
                    <Code2 size={64} />
                  )}
                </div>
                <span
                  className="absolute right-5 top-4
                  text-sm font-bold text-white/60 sm:right-7 sm:top-6"
                >
                  {project.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p
                  className="mb-2 text-xs font-bold uppercase
                  tracking-widest text-indigo-500 sm:mb-2.5"
                >
                  {project.category}
                </p>

                <h3 className="text-xl font-black sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:mt-4">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-indigo-500/10
                        px-3 py-1 text-xs font-semibold
                        text-indigo-500 sm:py-1.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-auto inline-flex items-center gap-2 pt-6
                  text-sm font-semibold text-indigo-500 transition
                  group-hover:translate-x-1 sm:pt-7 sm:text-base"
                >
                  {project.liveLink ? "Live Demo" : "View on GitHub"}
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      <div className="mt-9 text-center sm:mt-10">
        <a
          href="https://github.com/sagor14x-debug?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl
            border border-[var(--border)] px-5 py-3.5
            text-sm font-semibold transition hover:border-indigo-500 sm:w-auto sm:px-6 sm:py-4 sm:text-base"
        >
          <Code2 size={20} />
          Explore All GitHub Projects
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className={`${CONTAINER_CLASS} scroll-mt-20 py-14 sm:py-20 lg:py-24`}
    >
      <div
        className="relative overflow-hidden rounded-[24px]
        border border-indigo-500/30 bg-indigo-600/10 px-5 py-10
        text-center sm:rounded-[32px] sm:p-16"
      >
        <div
          className="pointer-events-none absolute left-1/2
          top-0 h-48 w-72 -translate-x-1/2
          rounded-full bg-indigo-500/20 blur-[90px]"
        />

        <p
          className="relative mb-3 text-xs font-bold
          uppercase tracking-[0.25em] text-indigo-500 sm:mb-4 sm:text-sm"
        >
          Get In Touch
        </p>

        <h2 className="relative text-3xl font-black sm:text-6xl">
          Let&apos;s Connect.
        </h2>

        <p
          className="relative mx-auto mt-4 max-w-xl text-sm
          leading-7 text-[var(--muted)] sm:mt-6 sm:text-base sm:leading-8"
        >
          I&apos;m interested in connecting with developers, learning from new
          experiences and exploring opportunities to grow as a software
          developer.
        </p>

        <div
          className="relative mt-7 flex flex-col items-center
          justify-center gap-3 text-sm font-medium sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
        >
          <a
            href="mailto:barmons793@gmail.com"
            className="inline-flex w-full max-w-full items-center justify-center
              gap-2 break-all rounded-xl border border-[var(--border)]
              bg-[var(--background)]/70 px-4 py-3
              transition hover:border-indigo-500
              hover:text-indigo-500 sm:w-auto sm:break-normal sm:px-5"
          >
            <Mail size={17} className="shrink-0" /> barmons793@gmail.com
          </a>

          <div
            className="inline-flex w-full items-center justify-center gap-2
              rounded-xl border border-[var(--border)]
              bg-[var(--background)]/70 px-4 py-2 sm:w-auto"
          >
            <a
              href="tel:+8801585957585"
              className="inline-flex items-center gap-2
                py-1 transition hover:text-indigo-500"
            >
              <Phone size={16} className="text-indigo-500" />
              01585957585
            </a>

            <span className="h-4 w-px bg-[var(--border)]" />

            <a
              href="https://wa.me/8801585957585"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="WhatsApp"
              className="inline-flex items-center justify-center
                rounded-lg p-1.5 text-emerald-500 transition
                hover:bg-emerald-500/10"
            >
              <WhatsAppIcon size={17} />
            </a>
          </div>
        </div>

        <div
          className="relative mt-6 flex flex-wrap
          justify-center gap-2.5 sm:mt-7 sm:gap-4"
        >
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
              rounded-xl bg-indigo-600 px-4 py-3
              text-sm font-semibold text-white transition
              hover:bg-indigo-500 sm:px-6 sm:py-4 sm:text-base"
          >
            <FileText size={18} /> View CV
          </a>

          <a
            href="https://github.com/sagor14x-debug"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
              rounded-xl border border-[var(--border)]
              bg-[var(--background)]/60 px-4 py-3
              text-sm font-semibold transition
              hover:border-indigo-500 sm:px-6 sm:py-4 sm:text-base"
          >
            <Code2 size={18} /> GitHub
          </a>

          <a
            href="https://linkedin.com/in/sagor-barmon-513135430/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
              rounded-xl border border-[var(--border)]
              bg-[var(--background)]/60 px-4 py-3
              text-sm font-semibold transition
              hover:border-indigo-500 sm:px-6 sm:py-4 sm:text-base"
          >
            <LinkedInIcon size={18} /> LinkedIn
          </a>

          <a
            href={CODEFORCES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
              rounded-xl border border-[var(--border)]
              bg-[var(--background)]/60 px-4 py-3
              text-sm font-semibold transition
              hover:border-indigo-500 sm:px-6 sm:py-4 sm:text-base"
          >
            Codeforces <ArrowUpRight size={17} />
          </a>

          <a
            href={CODECHEF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
              rounded-xl border border-[var(--border)]
              bg-[var(--background)]/60 px-4 py-3
              text-sm font-semibold transition
              hover:border-indigo-500 sm:px-6 sm:py-4 sm:text-base"
          >
            CodeChef <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-7 sm:py-8">
      <div
        className={`${CONTAINER_CLASS} flex flex-col
        items-center justify-between gap-4 text-center text-xs
        text-[var(--muted)] sm:flex-row sm:text-left sm:text-sm`}
      >
        <p>© {new Date().getFullYear()} Sagor Barmon. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-indigo-500"
          >
            View CV
          </a>
          <a href="#home" className="transition hover:text-indigo-500">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
