import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const experiences = [
  {
    id: "idevify",
    company: "Idevify Solutions Pvt. Ltd.",
    role: "Frontend Developer Intern",
    duration: "Sep 2026 – Present",
    logo: "/idevify.webp", // replace with Idevify logo
    alt: "Idevify Solutions Logo",
    highlights: [
      "Built a MERN-based admin CMS, implementing JWT-based cookie authentication and CRUD workflows across 4 content modules, including bulk uploads of up to 15 items.",
      "Optimized images with Sharp, reducing file sizes by 74–96%, and configured AWS S3 and CloudFront for image delivery and caching.",
      "Developed responsive React interfaces and admin CRUD workflows across multiple web applications, integrating REST APIs for collection management, customer records, purchase history, and order workflows; resolved UI inconsistencies and QA-reported defects.",
      "Integrated WebSocket APIs for real-time inventory alerts, enabling live stock updates; resolved connectivity issues and improved the responsiveness and usability of alert interfaces.",
      "Developed a tenant-aware AI chatbot interface using React, integrating chat APIs and conversation history with suggested prompts, Markdown rendering, draggable positioning, automatic scrolling, and loading and error states.",
    ],
  },
  {
    id: "hooc",
    company: "HOOC AI Technologies",
    role: "Full Stack Developer Intern",
    duration: "May 2026 – Jun 2026",
    logo: "/company.jfif", // replace with company logo
    alt: "366 Pi Technologies Logo",
    highlights: [
      "Replaced Firebase OTP with a third-party SMS API, cutting per-OTP cost to Rs. 0.40 and eliminating cloud vendor dependency for a pre-launch SaaS product.",
      "Integrated REST APIs across React frontend and Node.js/Express/MongoDB backend, enabling seamless data flow and consistent end-to-end application behavior.",
      "Architected a centralized i18n system using shared JSON files, shipping multi-language support for 3 languages — English, Hindi, and Punjabi — across the application.",
      "Collaborated with DevOps team on CI/CD pipeline setup and automated deployment workflows, contributing directly to production release readiness.",
      "Resolved multiple UI bugs across React components, improving frontend stability and maintaining visual consistency throughout active pre-launch development.",
    ],
  },
];

const Experience = () => {
  const [openId, setOpenId] = useState("idevify");

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-5 mt-10 flex flex-col sm:mx-9"
      id="experience"
    >
      <h1 className="text-2xl font-bold tracking-tight text-[#e5e5e5] md:text-3xl">
        Experience
      </h1>

      <div className="mt-4 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />

      <div className="mt-4 flex flex-col divide-y divide-white/10">
        {experiences.map((exp) => {
          const isOpen = openId === exp.id;

          return (
            <div key={exp.id} className="py-4 first:pt-1 last:pb-0">
              <button
                type="button"
                onClick={() => toggleItem(exp.id)}
                aria-expanded={isOpen}
                className="group flex w-full flex-col gap-3 text-left sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md bg-white/5">
                  <img
                    src={exp.logo}
                    alt={exp.alt}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col">
                  <h3 className="text-base font-semibold text-[#e5e5e5] transition-colors group-hover:text-white">
                    {exp.company}
                  </h3>
                  <p className="text-sm text-white/70">{exp.role}</p>
                </div>

                <div className="flex items-center justify-between gap-3 sm:ml-auto sm:justify-end">
                  <span className="whitespace-nowrap text-sm text-white/60">
                    {exp.duration}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-white/50 transition-transform duration-200 group-hover:text-white/80 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/70">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Experience;