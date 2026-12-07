"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const skills = [
  { title: "Programming", items: ["Python", "JavaScript", "TypeScript", "C++", "Java"] },
  { title: "AI & Machine Learning", items: ["TensorFlow", "PyTorch", "Scikit-learn", "NLP", "LLMs"] },
  { title: "Web Development", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS"] },
  { title: "Data & Databases", items: ["SQL", "MySQL", "MongoDB", "Pandas", "NumPy"] },
  { title: "Cloud & Tools", items: ["AWS", "Azure", "Git", "GitHub", "Linux"] },
  { title: "Cybersecurity", items: ["Cryptography", "Ethical Hacking", "Network Security"] },
];


const projects = [
  {
    number: "01",
    title: "Multi-Agent Sleep Assistance System",
    category: "AI / MACHINE LEARNING",
   description:
  "An AI-powered multi-agent system designed to analyze sleep patterns, detect irregularities, and generate personalized sleep recommendations using machine learning and LLM integration.",

features: [
  "Sleep stage detection and analysis.",
  "Sleep anomaly identification.",
  "AI-powered personalized recommendations.",
  "Multi-agent coordination and visualization.",
],

stack: ["Python", "Machine Learning", "NLP", "LLM", "Streamlit", "Multi-Agent AI"],
    repo: "https://github.com/sb1103/AI-Sleep-Assistant",
    report: "",
  },
  {
    number: "02",
    title: "Mini ERP + CRM Operations Portal",
    category: "FULL STACK DEVELOPMENT",
    description:
  "A full-stack business management application designed to streamline customer management, product inventory, and sales operations through a centralized dashboard.",

features: [
  "Customer and product management.",
  "Inventory tracking and automated stock updates.",
  "Sales challan generation and management.",
  "JWT-based authentication and role-based access.",
],

stack: [
  "React",
  "TypeScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Prisma",
  "JWT",
],
    repo: "https://github.com/sb1103/mini-erp-crm",
    report: "",
  },
  {
    number: "03",
    title: "AI Interactive Chatbot",
    category: "NLP / GENERATIVE AI",
    description:
  "An AI-powered interactive chatbot developed for the Department of Justice website to help users navigate legal information, access government resources, and retrieve relevant information through natural-language conversations.",

features: [
  "Natural language query processing.",
  "Automated FAQ assistance.",
  "Legal information retrieval.",
  "Intelligent website navigation.",
],

stack: [
  "Python",
  "NLP",
  "AI",
  "Web Development",
],
    repo: "",
report: "/chatbot-report.pdf",
  },
  {
    number: "04",
    title: "Abstractive Text Summarizer",
    category: "DEEP LEARNING / NLP",
    description:
  "A deep learning-based text summarization system that transforms lengthy documents into concise, meaningful summaries using NLP and Transformer-based models.",

features: [
  "Text preprocessing and analysis.",
  "Abstractive summary generation.",
  "Transformer-based model experimentation.",
  "Context-aware text summarization.",
],

stack: [
  "Python",
  "TensorFlow",
  "Keras",
  "NLP",
  "Transformers",
  "T5",
],
repo: "",
report: "/text-summarizer-report.pdf",
  },
];


const certifications = [
  "Fortinet Network Security Associate – AICTE Virtual Internship",
  "Palo Alto Cybersecurity – AICTE Virtual Internship",
  "Cryptography and Information Theory – Coursera",
  "Symmetric Cryptography – Coursera",
  "Business Analytics for Decision Making – Coursera",
];

export default function Home() {

  const [activeSection, setActiveSection] = useState("home");
const [selectedProject, setSelectedProject] =
  useState<(typeof projects)[number] | null>(null);
  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "skills",
      "projects",
      "education",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

useEffect(() => {
  const elements = document.querySelectorAll(
    ".reveal-on-scroll"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  elements.forEach((element) => {
    revealObserver.observe(element);
  });

  return () => revealObserver.disconnect();
}, []);

useEffect(() => {
  const canvas = document.getElementById(
    "neural-network-canvas"
  ) as HTMLCanvasElement | null;

  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationFrame: number;

  const nodes = Array.from({ length: 55 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00035,
    vy: (Math.random() - 0.5) * 0.00035,
  }));

  const resizeCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > 1) node.vx *= -1;
      if (node.y < 0 || node.y > 1) node.vy *= -1;

      const x = node.x * width;
      const y = node.y * height;

      nodes.forEach((other) => {
        const dx = (node.x - other.x) * width;
        const dy = (node.y - other.y) * height;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(other.x * width, other.y * height);
          ctx.strokeStyle = `rgba(139, 92, 246, ${
            (1 - distance / 150) * 0.22
          })`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      });

      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(34, 211, 238, 0.8)";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#8b5cf6";
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    animationFrame = requestAnimationFrame(draw);
  };

  resizeCanvas();
  draw();

  window.addEventListener("resize", resizeCanvas);

  return () => {
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resizeCanvas);
  };
}, []);

  return (
  
<main className="relative isolate min-h-screen overflow-hidden bg-[#08090d] text-white selection:bg-violet-500/30">

     
{/* AI Animated Background */}
<div className="ai-background" aria-hidden="true">
  <div className="ai-grid" />
  <div className="ai-glow ai-glow-one" />
  <div className="ai-glow ai-glow-two" />
  <div className="ai-glow ai-glow-three" />

<div className="ai-network-bg">
  <canvas id="neural-network-canvas" />
</div>
<div className="ai-particles">
  {Array.from({ length: 40 }).map((_, i) => (
    <span
      key={i}
      style={{
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        animationDelay: `${(i % 12) * -1}s`,
      }}
    />
  ))}
</div>


  <div className="ai-float ai-float-one">AI / ML</div>
  <div className="ai-float ai-float-two">{"</>"}</div>
  <div className="ai-float ai-float-three">NEURAL NETWORKS</div>
  <div className="ai-float ai-float-four">PYTHON</div>
  <div className="ai-float ai-float-five">01 / 101</div>
</div>

      {/* Navigation */}
       <nav className="sticky top-4 z-50 mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#11121a]/80 px-6 py-4 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          <a href="#home" className="text-xl font-bold tracking-tight">
            SUMIT<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <a
  href="#about"
  className={`relative transition duration-300 hover:text-white ${
    activeSection === "about"
      ? "text-violet-300"
      : "text-gray-400"
  }`}
>
  About
  {activeSection === "about" && (
    <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
  )}
</a>

<a
  href="#skills"
  className={`relative transition duration-300 hover:text-white ${
    activeSection === "skills" ? "text-violet-300" : "text-gray-400"
  }`}
>
  Skills
  {activeSection === "skills" && (
    <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
  )}
</a>

<a
  href="#projects"
  className={`relative transition duration-300 hover:text-white ${
    activeSection === "projects" ? "text-violet-300" : "text-gray-400"
  }`}
>
  Projects
  {activeSection === "projects" && (
    <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
  )}
</a>

<a
  href="#education"
  className={`relative transition duration-300 hover:text-white ${
    activeSection === "education" ? "text-violet-300" : "text-gray-400"
  }`}
>
  Education
  {activeSection === "education" && (
    <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
  )}
</a>

          </div>

          <a
            href="#contact"
            className="rounded-full border border-violet-400/40 px-5 py-2 text-sm text-violet-300 transition hover:bg-violet-500 hover:text-white"
          >
            Let's Connect ↗
          </a>
        </div>
      </nav>

      {/* Hero */}
      
{/* Hero */}
<section
  id="home"
  className="relative mx-auto grid min-h-[680px] max-w-7xl grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr]"
>
  {/* Left: Introduction */}
  <div className="relative z-10">
    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-400/20 bg-violet-400/[0.06] px-4 py-2 text-sm text-violet-300">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      B.Tech CSE Graduate · 2026
    </div>

    <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
      AI ENGINEERING · FULL STACK DEVELOPMENT
    </p>

    <h1 className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
      Hi, I'm
      <br />
      <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
        Sumit Barman.
      </span>
    </h1>

    <h2 className="mt-6 text-xl font-semibold text-gray-200 sm:text-2xl">
      AI Engineer & Software Developer
    </h2>

    <p className="mt-5 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
      I'm a Computer Science graduate from KIIT University,
      passionate about Artificial Intelligence, Machine Learning
      and Full Stack Development.

      I enjoy building intelligent applications, developing
      practical software solutions and transforming ideas
      into impactful technology products.
    </p>

    <div className="mt-9 flex flex-wrap gap-4">
      <a
        href="#projects"
        className="rounded-full bg-violet-600 px-7 py-4 text-sm font-semibold transition hover:bg-violet-500"
      >
        Explore My Projects ↗
      </a>

      <a
        href="#contact"
        className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-gray-300 transition hover:border-violet-400 hover:text-white"
      >
        Get In Touch
      </a>

      <a
        href="/resume.pdf"
        download="Sumit_Barman_AI_Engineer_CV.pdf"
        className="rounded-full border border-violet-400/40 px-7 py-4 text-sm font-semibold text-violet-300 transition hover:bg-violet-600 hover:text-white"
      >
        Download Resume ↓
      </a>
    </div>

    <div className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-7 text-sm text-gray-400">
      <span>📍 India</span>
      <span>🎓 KIIT University</span>
      <span>💻 AI & Software Engineering</span>
    </div>
  </div>

  {/* Right: Professional Photograph */}
<div className="relative mx-auto w-full max-w-[320px]">
  {/* AI Neural Network Animation */}
<div className="ai-network absolute -inset-16 z-0" aria-hidden="true">
  <svg viewBox="0 0 400 500" preserveAspectRatio="none">
    <line x1="40" y1="80" x2="150" y2="140" />
    <line x1="150" y1="140" x2="280" y2="90" />
    <line x1="280" y1="90" x2="360" y2="190" />
    <line x1="40" y1="80" x2="80" y2="280" />
    <line x1="80" y1="280" x2="190" y2="350" />
    <line x1="190" y1="350" x2="320" y2="300" />
    <line x1="320" y1="300" x2="360" y2="190" />
    <line x1="150" y1="140" x2="190" y2="350" />
    <line x1="280" y1="90" x2="320" y2="300" />

    <circle cx="40" cy="80" r="4" />
    <circle cx="150" cy="140" r="4" />
    <circle cx="280" cy="90" r="4" />
    <circle cx="360" cy="190" r="4" />
    <circle cx="80" cy="280" r="4" />
    <circle cx="190" cy="350" r="4" />
    <circle cx="320" cy="300" r="4" />
  </svg>
</div>
  <div className="relative z-10 overflow-hidden rounded-full border-4 border-white/10 shadow-xl">
    <Image
      src="/profile.jpeg"
      alt="Sumit Barman"
      width={400}
      height={400}
      priority
      className="aspect-square w-full object-cover object-top"
    />
  </div>

{/* Floating Technology Badges */}

<div className="tech-float pointer-events-none absolute -left-5 top-10 z-20 rounded-full border border-violet-400/30 bg-[#151321] px-3 py-2 text-xs font-semibold text-violet-300 shadow-lg">
  Python
</div>

<div className="tech-float pointer-events-none absolute -right-8 top-24 z-20 rounded-full border border-cyan-400/30 bg-[#101a20] px-3 py-2 text-xs font-semibold text-cyan-300 shadow-lg">
  TensorFlow
</div>

<div className="tech-float pointer-events-none absolute -left-8 bottom-24 z-20 rounded-full border border-blue-400/30 bg-[#111827] px-3 py-2 text-xs font-semibold text-blue-300 shadow-lg">
  React.js
</div>

<div className="tech-float pointer-events-none absolute -right-5 bottom-10 z-20 rounded-full border border-emerald-400/30 bg-[#101c18] px-3 py-2 text-xs font-semibold text-emerald-300 shadow-lg">
  AWS
</div>


  <div className="mt-5 text-center">
    <p className="font-semibold text-white">Sumit Barman</p>
    <p className="mt-1 text-sm text-gray-400">
      AI Engineer · Software Developer
    </p>
  </div>
</div>

    <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
      <div>
        <p className="font-semibold text-white">Sumit Barman</p>
        <p className="mt-1 text-sm text-gray-400">
          AI · ML · Full Stack Development
        </p>
      </div>
      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
        Open to Work
      </span>
    </div>

</section>


      {/* About */}
    <section id="about" className="reveal-on-scroll scroll-mt-28 border-t border-white/[0.07] bg-transparent px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] text-violet-400">
                ABOUT ME
            </p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Engineering ideas into reality.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-gray-400">
            <p>
              I'm a Computer Science and Engineering graduate from
              Kalinga Institute of Industrial Technology (KIIT),
              Bhubaneswar, with an interest in Artificial Intelligence,
              Machine Learning and software development.
            </p>
            <p>
              My experience includes developing AI-powered applications,
              working with machine learning frameworks, building web
              applications and exploring NLP and intelligent systems.
            </p>
            <p>
              I'm particularly interested in AI agents, Generative AI,
              Retrieval-Augmented Generation and building end-to-end
              products that solve real-world problems.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="reveal-on-scroll scroll-mt-28 border-t border-white/[0.07] bg-transparent px-6 py-16">
        <p className="text-sm font-semibold tracking-[0.25em] text-violet-400">
           TECHNICAL EXPERTISE
        </p>
        <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
          My Technical Toolkit
        </h2>
        <p className="mt-5 max-w-xl text-gray-400">
          Technologies and tools I have worked with across software
          engineering, AI and data-driven applications.
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="reveal-on-scroll rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-violet-400/40"
            >
              <h3 className="mb-6 text-lg font-semibold text-white">
                {skill.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
    <section id="projects" className="reveal-on-scroll scroll-mt-28 border-t border-white/[0.07] bg-transparent px-6 py-28">
        <div className="mx-auto max-w-7xl">
        
          <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
            Projects I've Built.
          </h2>
          <p className="mt-5 max-w-xl text-gray-400">
            A selection of academic and personal projects exploring
            intelligent systems, machine learning and software development.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                onClick={() => setSelectedProject(project)}
className="project-card-3d reveal-on-scroll group relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#171827] via-[#11131b] to-[#0b0d15] p-8 transition-all duration-500 hover:-translate-y-3 hover:border-cyan-300/50 hover:shadow-[0_20px_60px_rgba(139,92,246,0.18)]"
              >
                <div className="flex items-center justify-between">

                  <span className="text-xs tracking-widest text-gray-500">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-10 text-2xl font-bold transition group-hover:text-violet-300">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-20 leading-7 text-gray-400">
                  {project.description}
                </p>

                
{project.repo && (
  <a
    href={project.repo}
    target="_blank"
    rel="noreferrer"
    className="mt-7 inline-flex items-center gap-2 rounded-full border border-violet-400/30 px-5 py-3 text-sm font-medium text-violet-300 transition hover:bg-violet-600 hover:text-white"
  >
    View Source Code <span>↗</span>
  </a>
)}

              </article>
            ))}
          </div>
        </div>
      </section>

     
{/* Education and certifications */}
<section
  id="education"
 className="reveal-on-scroll scroll-mt-28 border-t border-white/[0.07] bg-transparent px-6 py-16"
>
  <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">

    {/* Academic Background - Left */}
    <div>
      <p className="text-sm font-semibold tracking-[0.25em] text-violet-400">
        EDUCATION
      </p>

      <h2 className="mt-5 text-4xl font-bold">
        Academic Background
      </h2>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-7">
        <span className="text-sm text-violet-400">
          2022 – 2026
        </span>

        <h3 className="mt-4 text-xl font-bold">
          B.Tech in Computer Science & Engineering
        </h3>

        <p className="mt-3 text-gray-400">
          Kalinga Institute of Industrial Technology (KIIT),
          Bhubaneswar, Odisha.
        </p>

        <p className="mt-5 text-sm text-gray-500">
          CGPA: 7.17 / 10
        </p>
      </div>
    </div>

    {/* Certifications - Right */}
    <div>
      <p className="text-sm font-semibold tracking-[0.25em] text-violet-400">
        LEARNING
      </p>

      <h2 className="mt-5 text-4xl font-bold">
        Certifications & Training
      </h2>

      <div className="mt-10 space-y-3">
        {certifications.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-violet-400/40"
          >
            <p className="text-sm leading-6 text-gray-300">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>

  </div>
</section>


      {/* Contact */}
    <section id="contact" className="reveal-on-scroll scroll-mt-28 border-t border-white/[0.07] bg-transparent px-6 py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold tracking-[0.25em] text-violet-400">
            GET IN TOUCH
          </p>
          <h2 className="mt-6 text-4xl font-bold sm:text-6xl">
            Let's build something
            <span className="block bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
              meaningful together.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
            I'm interested in opportunities across AI engineering,
            machine learning and full stack development. Let's connect
            and explore possibilities.
          </p>

        
<div className="mt-10 flex flex-wrap justify-center gap-4">
  <a
    href="https://github.com/sb1103"
    target="_blank"
    rel="noreferrer"
    className="rounded-full border border-white/15 px-7 py-3 text-sm transition hover:border-violet-400 hover:bg-violet-500/10"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/sumit1155"
    target="_blank"
    rel="noreferrer"
    className="rounded-full border border-white/15 px-7 py-3 text-sm transition hover:border-violet-400 hover:bg-violet-500/10"
  >
    LinkedIn ↗
  </a>

  <a
    href="mailto:sumitbarman113@gmail.com"
    className="rounded-full bg-violet-600 px-7 py-3 text-sm font-semibold transition hover:bg-violet-500"
  >
    Email Me ↗
  </a>
</div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Sumit Barman. All rights reserved.</p>
          <a href="#home" className="transition hover:text-violet-400">
            Back to top ↑
          </a>
        </div>
      </footer>
      

{/* Interactive Project Details Panel */}
{selectedProject && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    onClick={() => setSelectedProject(null)}
  >
    <div
      className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-violet-400/30 bg-[#11121b] p-7 shadow-2xl shadow-violet-500/10 sm:p-10"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        onClick={() => setSelectedProject(null)}
        className="sticky top-0 z-20 ml-auto mb-3 block rounded-full border border-white/10 bg-[#11121b] px-3 py-2 text-gray-400 transition hover:border-violet-400 hover:text-white"
        aria-label="Close project details"
      >
        ✕
      </button>

      <p className="text-sm font-semibold tracking-widest text-violet-400">
        PROJECT {selectedProject.number} / DETAILS
      </p>

      <h2 className="mt-5 pr-8 text-3xl font-bold text-white">
        {selectedProject.title}
      </h2>

      <p className="mt-5 leading-8 text-gray-400">
        {selectedProject.description}
      </p>
{selectedProject.features && (
  <div className="mt-7">
    <h3 className="text-lg font-semibold text-white">
      Key Features:
    </h3>

    <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-300">
      {selectedProject.features.map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
  </div>
)}
      <div className="mt-8">
        <h3 className="text-sm font-semibold tracking-widest text-cyan-300">
          TECHNOLOGY STACK
        </h3>

        <div className="mt-4 flex flex-wrap gap-2">
          {selectedProject.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {selectedProject.repo && (
        <a
          href={selectedProject.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex rounded-full border border-violet-400/40 px-6 py-3 font-medium text-violet-300 transition hover:bg-violet-500 hover:text-white"
        >
          View Source Code ↗
        </a>
      )}

{selectedProject.report && (
  <a
    href={selectedProject.report}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-4 inline-flex rounded-full border border-cyan-400/40 px-6 py-3 font-medium text-cyan-300 transition hover:bg-cyan-400/10"
  >
    View Project Report ↗
  </a>
)}

    </div>
  </div>
)}
</main>
  );
}
