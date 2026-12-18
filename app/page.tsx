
"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  GraduationCap,
  Mail,
  Download,
  Menu,
  X,
  Sun,
  Moon,
  ChevronsDown,
  Home,
  User,
  Brain,
  Briefcase,
  Folder,
  PenTool,
  Palette,
  Eye,
  ArrowUpRight,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";

// --- Project Types ---
type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  type: "image" | "video";
};

// --- Project Data ---
const projects: Project[] = [
  ...Array.from({ length: 38 }, (_, i) => ({
    id: i + 1,
    title: `Graphic Design ${i + 1}`,
    category: "Graphic Design",
    image: `/projects/design${i + 1}.jpg`,
    type: "image" as const,
  })),

  ...Array.from({ length: 12 }, (_, i) => ({
    id: i + 39,
    title: `Banner Design ${i + 1}`,
    category: "Banner",
    image: `/projects/banner${i + 1}.jpg`,
    type: "image" as const,
  })),

  ...Array.from({ length: 10 }, (_, i) => ({
    id: i + 51,
    title: `Motion Design ${i + 1}`,
    category: "Motion",
    image: `/projects/motion${i + 1}.mp4`,
    type: "video" as const,
  })),
];

const categories = [
  "All",
  "Graphic Design",
  "Banner",
  "Motion",
  "Brand",
];

// --- Skills Progress Bar ---
const SkillBar = ({
  name,
  percentage,
}: {
  name: string;
  percentage: string;
}) => (
  <div className="mb-5 group/bar">
    <div className="flex justify-between mb-2">
      <span className="text-[13px] font-medium text-gray-700 dark:text-gray-300 group-hover/bar:text-blue-500 transition-colors">
        {name}
      </span>
      <span className="text-[11px] font-mono text-gray-400">
        {percentage}
      </span>
    </div>

    <div className="w-full bg-black/5 dark:bg-white/5 h-1.5 rounded-full overflow-hidden border border-black/5 dark:border-white/5">
      <div
        className="bg-blue-500 h-full rounded-full transition-all duration-1000 ease-out group-hover/bar:bg-cyan-400 group-hover/bar:shadow-[0_0_8px_#22d3ee]"
        style={{ width: percentage }}
      />
    </div>
  </div>
);

// --- Theme Toggle ---
const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() =>
        setTheme(theme === "dark" ? "light" : "dark")
      }
      aria-label="Toggle theme"
      className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-blue-500 hover:text-white transition-all active:scale-90"
    >
      {theme === "dark" ? (
        <Sun size={18} className="text-yellow-400" />
      ) : (
        <Moon size={18} className="text-blue-600" />
      )}
    </button>
  );
};

// --- Main Portfolio ---
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Project Gallery States
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Education", id: "education" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;

      navLinks.forEach((link) => {
        const element = document.getElementById(link.id);

        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + height
          ) {
            setActiveSection(link.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter Projects
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, 3);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setShowAllProjects(false);
  };

  // Image / Video Preview Navigation
  const openNextProject = () => {
    if (!selectedProject) return;

    const currentIndex = filteredProjects.findIndex(
      (project) => project.id === selectedProject.id
    );

    const nextIndex =
      (currentIndex + 1) % filteredProjects.length;

    setSelectedProject(filteredProjects[nextIndex]);
  };

  const openPreviousProject = () => {
    if (!selectedProject) return;

    const currentIndex = filteredProjects.findIndex(
      (project) => project.id === selectedProject.id
    );

    const previousIndex =
      (currentIndex - 1 + filteredProjects.length) %
      filteredProjects.length;

    setSelectedProject(filteredProjects[previousIndex]);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }

      if (event.key === "ArrowRight") {
        openNextProject();
      }

      if (event.key === "ArrowLeft") {
        openPreviousProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, filteredProjects]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-gray-800 dark:text-gray-300 selection:bg-blue-500/30 font-sans transition-colors duration-300">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md border-b border-black/5 dark:border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent tracking-tighter cursor-default">
            <a href="#" className="text-3xl font-black tracking-[-2px]">
              zee<span className="text-[var(--accent)]">.</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-8 text-[14px] font-medium">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.id === "home" ? "#" : `#${link.id}`}
                className={`relative py-1 transition-all ${
                  activeSection === link.id
                    ? "text-blue-600 dark:text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-white"
                }`}
              >
                {link.name}

                {activeSection === link.id && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-cyan-500 shadow-[0_0_8px_#3b82f6]" />
                )}
              </a>
            ))}

            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden fixed top-4 right-8 z-[1000] flex flex-col-reverse items-end gap-4">
          <div
            className={`bg-white dark:bg-[#111] rounded-2xl shadow-2xl border border-black/5 dark:border-white/5 p-4 min-w-[200px] transition-all duration-300 transform origin-bottom-right ${
              isMenuOpen
                ? "opacity-100 scale-100 visible"
                : "opacity-0 scale-90 invisible"
            }`}
          >
            <div className="flex flex-col gap-1">
              {[
                { name: "Home", id: "home", icon: <Home size={18} /> },
                { name: "About", id: "about", icon: <User size={18} /> },
                { name: "Skills", id: "skills", icon: <Brain size={18} /> },
                {
                  name: "Education",
                  id: "education",
                  icon: <GraduationCap size={18} />,
                },
                {
                  name: "Experience",
                  id: "experience",
                  icon: <Briefcase size={18} />,
                },
                {
                  name: "Projects",
                  id: "projects",
                  icon: <Folder size={18} />,
                },
                { name: "Contact", id: "contact", icon: <Mail size={18} /> },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                    activeSection === link.id
                      ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 font-bold"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5"
                  }`}
                >
                  {link.icon}
                  <span className="text-[15px]">{link.name}</span>
                </a>
              ))}

              <div className="pt-2 mt-2 border-t border-black/5 dark:border-white/5 flex justify-center">
                <ThemeToggle />
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-blue-600 shadow-xl text-white transition-all active:scale-90 z-[1001]"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header
        id="home"
        className="relative w-full min-h-screen border-b border-black/5 dark:border-white/5 overflow-hidden flex items-center pt-14 md:pt-0"
      >
        <div className="absolute top-20 right-[-100px] w-[500px] h-[500px] opacity-[0.05] dark:opacity-[0.03] text-blue-500 z-0">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full fill-none stroke-current stroke-[0.5]"
          >
            <circle cx="50" cy="50" r="48" strokeDasharray="5 5" />
            <path d="M50 2L98 50L50 98L2 50Z" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 md:gap-16 relative z-10 w-full py-12 md:py-20">
          <div className="flex-1 space-y-6 md:space-y-8 text-center md:text-left order-2 md:order-1">
            <div className="flex items-center justify-center md:justify-start gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-500 flex items-center gap-2">
                <span className="hidden md:block w-8 h-[1px] bg-blue-500" />
                Discovery & Innovation
              </span>
            </div>

            <h2 className="text-[40px] leading-[1.1] md:text-7xl font-bold text-gray-900 dark:text-white tracking-tight">
              Graphic Designer <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                & Visual Artist
              </span>
            </h2>

            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto md:mx-0">
              I&apos;m{" "}
              <span className="text-gray-900 dark:text-white font-semibold">
                ZEE
              </span>{" "}
              I specialize in creating eye-catching graphic designs, visual
              identities and creative digital experiences.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
              <a
                href="/cv.pdf"
                download="resume.pdf"
                className="flex items-center gap-3 bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-500 transition-all shadow-lg active:scale-95 whitespace-nowrap group w-full sm:w-auto justify-center"
              >
                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 p-1.5 rounded-full border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.01]">
                {[1, 2, 3].map((number) => (
                  <div
                    key={number}
                    className="group/icon relative w-9 h-9 md:w-10 md:h-10 rounded-full border border-black/10 dark:border-white/10 bg-white flex items-center justify-center p-2 hover:border-blue-500 transition-all cursor-help"
                  >
                    <img
                      src={`/projects/skill${number}.jpg`}
                      alt={`Skill ${number}`}
                      className="w-full h-full object-contain opacity-60 group-hover/icon:opacity-100 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 relative w-full aspect-square flex items-center justify-center order-1 md:order-2">
            <div className="absolute inset-0 rounded-full bg-blue-500 opacity-[0.08] blur-[80px] animate-pulse" />

            <div className="relative w-[85%] h-[85%] md:w-[90%] md:h-[90%] rounded-full border border-black/5 dark:border-white/10 p-2 md:p-4 z-10 overflow-hidden shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5">
                <img
                  src="/head.jpg"
                  alt="ZEE"
                  className="w-full h-full object-cover scale-110 translate-y-2 hover:scale-125 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-blue-500 animate-bounce hidden md:block">
          <ChevronsDown size={28} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-24">

        {/* About Section */}
        <section id="about" className="mb-40 scroll-mt-28">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-500 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-blue-500" />
                Discovery
              </h2>

              <h3 className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
                About My <span className="text-gray-400 italic">Journey</span>
              </h3>

              <div className="space-y-4 text-[17px] leading-relaxed text-gray-600 dark:text-gray-400">
                <p>
                  My name is <span className="text-blue-400 font-semibold">Zee.</span>{" "}
                  I am a{" "}
                  <span className="text-blue-400 font-medium">Graphic Designer</span>{" "}
                  with a passion for creating meaningful visual experiences and
                  creative designs.
                </p>

                <p>
                  With over <span className="text-blue-400">2+ years of experience</span>{" "}
                  in Graphic Design Field, I enjoy in{" "}
                  <span className="text-blue-400">Graphic Design and Motion Video</span>{" "}
                  using tools like Adobe PS, AE, and AI. My work focuses on
                  combining aesthetics with clear visual communication to create
                  designs that connect with people.
                </p>

                <p className="mt-5 leading-8 text-[var(--muted)]">
                  From brand identity to digital graphics and social media
                  content, every project is an opportunity to explore new ideas
                  and tell a unique visual story.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:border-blue-500/30 transition-all group">
                  <Brain size={20} className="text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-sm dark:text-white">
                    Creative Thinking
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Exploring fresh ideas and creative concepts to produce
                    distinctive and memorable visual designs.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:border-cyan-500/30 transition-all group">
                  <Eye size={20} className="text-cyan-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-sm dark:text-white">
                    Visual Storytelling
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Turning ideas into clear and engaging visuals that
                    communicate messages and connect with audiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-40 scroll-mt-28">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Palette size={22} />
            </div>
            <h3 className="text-3xl font-bold dark:text-white">
              Technical Skills
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            {[
              {
                title: "Tools & Softwares",
                icon: <PenTool size={16} />,
                skills: [
                  ["Photoshop", "90%"],
                  ["Illustrator", "95%"],
                  ["After Effects", "80%"],
                  ["Premiere Pro", "85%"],
                ],
              },
            ].map((group, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl border border-black/5 dark:border-white/5 bg-black/[0.01] dark:bg-white/[0.01] hover:bg-white/[0.03] transition-all group"
              >
                <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-3 group-hover:text-blue-500 transition-colors">
                  {group.icon} {group.title}
                </h4>

                {group.skills.map(([name, pct]) => (
                  <SkillBar
                    key={name}
                    name={name}
                    percentage={pct}
                  />
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mb-40 scroll-mt-28">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <GraduationCap size={22} />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/10 bg-white dark:bg-[#0a0a0a] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 group flex flex-col justify-center cursor-default">
              <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-500 font-bold tracking-[0.2em] uppercase">
                Certification
              </span>

              <h4 className="text-xl font-bold text-gray-900 dark:text-white mt-3 leading-tight group-hover:text-blue-600 transition-colors">
                Mastering Adobe Photoshop(MAP)
              </h4>

              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm font-medium">
                Donato
              </p>
            </div>

            <div className="p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/10 bg-white dark:bg-[#0a0a0a] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 group flex flex-col justify-center cursor-default">
              <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.2em] font-bold">
                Certification
              </span>

              <h4 className="text-xl font-bold text-gray-900 dark:text-white mt-3 group-hover:text-blue-600 transition-colors">
                Mastering Adobe Illustrator(MAI)
              </h4>

              <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm font-medium">
                Donato
              </p>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-40 scroll-mt-28">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Briefcase size={22} />
            </div>

            <h3 className="text-3xl font-bold dark:text-white">
              Experience
            </h3>
          </div>

          <div className="p-10 mb-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 bg-black/[0.01] dark:bg-[#0a0a0a] hover:border-cyan-500/30 transition-all duration-500 group relative">
            <div className="flex flex-col md:flex-row justify-between gap-8">
              <div className="flex gap-8">
                <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 flex items-center justify-center p-3 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                  <PenTool className="text-cyan-500" size={32} />
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-cyan-400 group-hover:text-cyan-500 transition-colors">
                    Freelance Graphic Designer
                  </h4>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 font-medium">
                    <span className="text-cyan-600">2022 — Present</span>
                    <span className="w-4 h-[1px] bg-gray-300 dark:bg-white/10" />
                    <span>Freelance Graphic Designer</span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mb-8">
                    Working as a freelance graphic designer{" "}
                    <span className="dark:text-white">
                      creating impactful visual designs
                    </span>{" "}
                    and creative solutions for clients across different
                    industries.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Adobe Photoshop",
                      "Adobe Illustrator",
                      "After Effects",
                      "Premiere Pro",
                    ].map((t) => (
                      <span
                        key={t}
                        className="px-4 py-1.5 rounded-full border border-cyan-500/10 bg-cyan-500/5 text-cyan-600 dark:text-cyan-400 text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================= */}
        {/* SELECTED WORKS SECTION */}
        {/* ========================================= */}

        <section id="projects" className="mb-40 scroll-mt-28">

          {/* Section Heading */}
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-500 flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-blue-500" />
              Collections of My Work
            </span>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
              <div>
                <h3 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-tight">
                  My <span className="text-blue-500">Projects.</span>
                </h3>

                <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl leading-relaxed">
                  A collection of creative designs, visual identities,
                  banners and motion projects.
                </p>
              </div>

              <div className="text-sm text-gray-400 font-mono">
                {filteredProjects.length} PROJECTS
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-10 border-b border-black/5 dark:border-white/10 pb-6">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter(
                      (project) => project.category === category
                    ).length;

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                    activeCategory === category
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20"
                      : "bg-transparent text-gray-500 dark:text-gray-400 border-black/10 dark:border-white/10 hover:border-blue-500 hover:text-blue-500"
                  }`}
                >
                  {category}
                  <span className="ml-2 text-[11px] opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Project Gallery */}
          {filteredProjects.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left group relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-[#151515] border border-black/5 dark:border-white/10 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {project.type === "video" ? (
                        <video
                          src={project.image}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          muted
                          loop
                          autoPlay
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}

                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                          {project.type === "video" ? (
                            <Play size={20} fill="currentColor" />
                          ) : (
                            <ArrowUpRight size={22} />
                          )}
                        </div>
                      </div>

                      {project.type === "video" && (
                        <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm flex items-center gap-1.5">
                          <Play size={10} fill="currentColor" />
                          Motion
                        </span>
                      )}
                    </div>

                    <div className="p-5 flex items-center justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
                          {project.title}
                        </h4>

                        <p className="text-xs text-gray-500 mt-1">
                          {project.category}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="text-gray-400 group-hover:text-blue-500 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all"
                      />
                    </div>
                  </button>
                ))}
              </div>

              {/* See More Button */}
              {filteredProjects.length > 3 && (
                <div className="flex justify-center mt-12">
                  <button
                    onClick={() =>
                      setShowAllProjects(!showAllProjects)
                    }
                    className="group flex items-center gap-3 px-8 py-4 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white hover:border-blue-600 text-gray-800 dark:text-white font-semibold transition-all duration-300 shadow-sm"
                  >
                    {showAllProjects
                      ? "Show Less"
                      : `See More (${filteredProjects.length})`}

                    <ChevronsDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        showAllProjects ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-24 text-center border border-dashed border-black/10 dark:border-white/10 rounded-3xl">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Folder size={28} />
              </div>

              <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                No Brand Projects Yet
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                Brand identity projects will be added soon.
              </p>
            </div>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white dark:bg-[#0a0a0a] rounded-[3rem] p-12 shadow-2xl border border-black/5 dark:border-white/5 flex flex-col items-center text-center group transition-all duration-500">
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tighter">
                Get In Touch
              </h2>

              <p className="text-gray-500 dark:text-gray-400 mb-10 font-medium">
                Have a project in mind or just want to say hi?
              </p>

              <div className="w-full flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:your@email.com"
                  aria-label="Email"
                  className="flex items-center gap-3 bg-gray-900 dark:bg-white/10 text-white px-8 py-4 rounded-2xl transition-all hover:bg-black dark:hover:bg-white/20 shadow-lg active:scale-95 group/email min-w-[160px] justify-center"
                >
                  <Mail
                    size={20}
                    className="group-hover/email:scale-110 transition-transform"
                  />
                  <span className="font-bold">Email Me</span>
                </a>

                <a
                  href="https://t.me/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="flex items-center gap-3 bg-[#229ED9] text-white px-8 py-4 rounded-2xl transition-all hover:bg-[#168ac1] shadow-lg active:scale-95 group/tg min-w-[160px] justify-center"
                >
                  <FaTelegramPlane
                    size={20}
                    className="group-hover/tg:scale-110 transition-transform"
                  />
                  <span className="font-bold">Telegram</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Project Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[2000] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          onClick={() => setSelectedProject(null)}
        >
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-5 right-5 md:top-8 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-20"
            aria-label="Close preview"
          >
            <X size={24} />
          </button>

          {filteredProjects.length > 1 && (
            <>
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  openPreviousProject();
                }}
                className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-20"
                aria-label="Previous project"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                onClick={(event) => {
                  event.stopPropagation();
                  openNextProject();
                }}
                className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-20"
                aria-label="Next project"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <div
            className="w-full max-w-5xl max-h-[90vh] flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="w-full flex-1 min-h-0 flex items-center justify-center">
              {selectedProject.type === "video" ? (
                <video
                  key={selectedProject.image}
                  src={selectedProject.image}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-[75vh] rounded-xl shadow-2xl"
                />
              ) : (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
                />
              )}
            </div>

            <div className="text-center mt-5">
              <h3 className="text-white text-lg md:text-xl font-bold">
                {selectedProject.title}
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                {selectedProject.category}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-black/5 dark:border-white/5 py-12 text-center text-[12px] text-gray-500 font-medium">
        © {new Date().getFullYear()} ZEE. Designed with intention.
      </footer>
    </div>
  );
}
