import { motion } from "framer-motion";

const icon = (slug) => `https://cdn.simpleicons.org/${slug}`;

const skillGroups = [
  {
    title: "Frontend",
    span: "lg:col-span-5",
    cols: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-7",
    skills: [
      { name: "HTML", logo: icon("html5"), color: "#E34F26" },
      { name: "CSS", logo: icon("css"), color: "#8B5CF6" },
      { name: "JavaScript", logo: icon("javascript"), color: "#F7DF1E" },
      { name: "TypeScript", logo: icon("typescript"), color: "#3178C6" },
      { name: "React", logo: icon("react"), color: "#61DAFB" },
      { name: "Tailwind CSS", logo: icon("tailwindcss"), color: "#06B6D4" },
      { name: "Material UI", logo: icon("mui"), color: "#007FFF" },
    ],
  },
  {
    title: "Backend",
    span: "lg:col-span-3",
    cols: "grid-cols-3",
    skills: [
      { name: "Node.js", logo: icon("nodedotjs"), color: "#5FA04E" },
      { name: "Express", logo: icon("express/white"), color: "#FFFFFF" },
      { name: "MongoDB", logo: icon("mongodb"), color: "#47A248" },
    ],
  },
  {
    title: "State management",
    span: "lg:col-span-2",
    cols: "grid-cols-2",
    skills: [
      { name: "Redux Toolkit", logo: icon("redux"), color: "#764ABC" },
      { name: "Zustand", emoji: "🐻", color: "#D9A066" },
    ],
  },
];

const SkillTile = ({ skill }) => (
  <motion.div
    whileHover={{ y: -4 }}
    style={{ "--c": skill.color }}
    className="group relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-4 transition-colors hover:border-[var(--c)]"
  >
    <span className="pointer-events-none absolute -top-6 h-16 w-16 rounded-full bg-[var(--c)] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-50" />

    {skill.logo ? (
      <img src={skill.logo} alt="" loading="lazy" className="relative h-8 w-8" />
    ) : (
      <span aria-hidden="true" className="relative text-3xl leading-8">
        {skill.emoji}
      </span>
    )}

    <span className="relative text-center text-xs text-white/70 group-hover:text-white">
      {skill.name}
    </span>
  </motion.div>
);

const Skills = () => {
  return (
    <div id="skills" className="mx-5 mt-10 flex flex-col sm:mx-9">
      <h1 className="text-2xl font-bold tracking-tight text-[#e5e5e5] md:text-3xl">
        Tech Stack
      </h1>

      <div className="mt-4 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
        {skillGroups.map((group, idx) => (
          <motion.section
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className={`rounded-3xl border border-white/10 bg-white/[0.02] p-4 ${group.span}`}
          >
            <h2 className="mb-3 text-sm font-semibold text-white/60">
              {group.title}
            </h2>
            <div className={`grid gap-2.5 ${group.cols}`}>
              {group.skills.map((skill) => (
                <SkillTile key={skill.name} skill={skill} />
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
};

export default Skills;