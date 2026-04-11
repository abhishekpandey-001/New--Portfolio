import { motion } from "framer-motion";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-5 mt-10 flex flex-col sm:mx-9"
      id="experience"
    >
      <h1 className="text-[#e5e5e5] text-2xl font-bold tracking-tight md:text-3xl">
        Experience
      </h1>

      <div className="mt-4 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        {/* Company Logo */}
        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md">
          <img
            src="/company.png" // replace with company logo
            alt="366 Pi Technologies Logo"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <h3 className="text-base font-semibold text-[#e5e5e5]">
            366 Pi Technologies
          </h3>
          <p className="text-sm text-white/70">
            Software Engineer (Frontend)
          </p>
        </div>

        {/* Duration */}
        <div className="text-sm text-white/60 sm:ml-auto whitespace-nowrap">
          Apr 2026 – Present
        </div>
      </div>

      {/* Description */}
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/70">
        <li>
          Building and optimizing scalable frontend applications using React and modern JavaScript
        </li>
        <li>
          Working with REST APIs and focusing on clean, maintainable architecture
        </li>
        <li>
          Collaborating with team members to develop production-ready features
        </li>
        <li>
          Improving performance, responsiveness, and overall user experience
        </li>
      </ul>
    </motion.div>
  );
};

export default Experience;