import React from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";

const projects = [
  {
    title: "Forge UI",
    description:
      "AI-driven React app that converts text prompts into optimized UI components using Gemini API, featuring live in-browser preview via Sandpack and performance-focused architecture.",
    image: "/forgeui.png",
    accent: "139, 92, 246",
    tech: [
      { name: "React", logo: "https://cdn.simpleicons.org/react" },
      { name: "Sandpack", logo: "https://cdn.simpleicons.org/codesandbox/white" },
      { name: "Tailwind", logo: "https://cdn.simpleicons.org/tailwindcss" },
      { name: "Gemini API", logo: "https://cdn.simpleicons.org/google" },
    ],
    live: "https://forge-ui-alpha.vercel.app/",
    github: "https://github.com/abhishekpandey-001/ForgeUI",
  },
  {
    title: "Artifacta-Landing Page",
    description:
      "Modern, responsive landing page built with React and Vite, featuring smooth animations and a modular, performance-optimized architecture.",
    image: "/landingpage.png",
    accent: "56, 189, 248",
    tech: [
      { name: "React", logo: "https://cdn.simpleicons.org/react" },
      { name: "Tailwind CSS", logo: "https://cdn.simpleicons.org/tailwindcss" },
      { name: "Framer Motion", logo: "https://cdn.simpleicons.org/framer" },
    ],
    live: "https://artifacta-frontend.vercel.app/",
    github: "https://github.com/abhishekpandey-001/Artifacta-Frontend/tree/main",
  },
  {
    title: "Developer Portfolio",
    description:
      "A clone of Apple's website that showcases their products and services.",
    image: "/portfolio.png",
    accent: "251, 146, 60",
    tech: [
      { name: "React", logo: "https://cdn.simpleicons.org/react" },
      { name: "Tailwind CSS", logo: "https://cdn.simpleicons.org/tailwindcss" },
      { name: "Framer Motion", logo: "https://cdn.simpleicons.org/framer" },
    ],
    live: "https://new-portfolio-sepia-six.vercel.app/",
    github: "https://github.com/abhishekpandey-001/New--Portfolio",
  },
];

const ProjectCard = ({ project, featured, delay }) => {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(${project.accent}, 0.18), transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/25 ${
        featured ? "md:col-span-2 lg:flex-row" : ""
      }`}
    >
      <motion.div
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Screenshot */}
      <div
        className={`relative p-3 pb-0 ${featured ? "lg:w-3/5 lg:p-4" : ""}`}
        style={{
          background: `linear-gradient(160deg, rgba(${project.accent}, 0.22), transparent 75%)`,
        }}
      >
        <div
          className={`overflow-hidden border border-white/10 bg-black/40 shadow-2xl ${
            featured ? "rounded-t-xl lg:h-full lg:rounded-xl" : "rounded-t-xl"
          }`}
        >
          <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
            <span className="h-2 w-2 rounded-full bg-green-400/70" />
          </div>
          <img
            src={project.image}
            alt={project.title}
            className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative flex flex-1 flex-col p-5 ${
          featured ? "lg:justify-center lg:p-8" : ""
        }`}
      >
        <h3
          className={`font-bold tracking-tight text-white ${
            featured ? "text-2xl lg:text-3xl" : "text-xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/65">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t.name}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/75"
            >
              <img src={t.logo} alt="" className="h-3.5 w-3.5" />
              {t.name}
            </span>
          ))}
        </div>

        <div className={`flex gap-3 pt-5 ${featured ? "" : "mt-auto"}`}>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/85"
          >
            Live <IconArrowUpRight size={16} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/50 hover:text-white"
          >
            <IconBrandGithub size={16} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <div id="projects" className="mx-5 mt-10 flex flex-col sm:mx-9">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="text-2xl font-bold tracking-tight text-[#e5e5e5] md:text-3xl"
      >
        My Projects
      </motion.h1>

      <div className="mt-4 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />

      <p className="mt-4 text-white/60">
        I've worked on a variety of projects, from simple websites to complex
        web applications. Here are a few of my favorites.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.title}
            project={project}
            featured={idx === 0}
            delay={idx * 0.08}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;