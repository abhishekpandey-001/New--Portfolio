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
            src="/company.jfif" // replace with company logo
            alt="366 Pi Technologies Logo"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <h3 className="text-base font-semibold text-[#e5e5e5]">
            HOOC AI Technologies
          </h3>
          <p className="text-sm text-white/70">
            Full Stack Developer Intern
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
  Replaced Firebase OTP with a third-party SMS API, cutting per-OTP cost to Rs. 0.40 and eliminating cloud vendor dependency for a pre-launch SaaS product.
</li>
<li>
  Integrated REST APIs across React frontend and Node.js/Express/MongoDB backend, enabling seamless data flow and consistent end-to-end application behavior.
</li>
<li>
  Architected a centralized i18n system using shared JSON files, shipping multi-language support for 3 languages — English, Hindi, and Punjabi — across the application.
</li>
<li>
  Collaborated with DevOps team on CI/CD pipeline setup and automated deployment workflows, contributing directly to production release readiness.
</li>
<li>
  Resolved multiple UI bugs across React components, improving frontend stability and maintaining visual consistency throughout active pre-launch development.
</li>
      </ul>
    </motion.div>
  );
};

export default Experience;