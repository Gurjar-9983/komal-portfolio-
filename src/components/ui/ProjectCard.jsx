
import { motion } from "framer-motion";
import {
  ExternalLink,
  Shield,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const ProjectCard = ({
  name,
  category,
  tagline,
  description,
  status,
  technologies,
  integrations,
  features,
  featured,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8 }}
      className={`group relative overflow-hidden rounded-3xl border bg-slate-900/70 p-8 backdrop-blur-xl transition-all duration-500 ${
        featured
          ? "border-cyan-400/40 hover:border-cyan-400"
          : "border-slate-700 hover:border-cyan-400/60"
      } hover:shadow-[0_0_45px_rgba(34,211,238,0.15)]`}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl transition duration-500 group-hover:bg-cyan-400/20" />

      <div className="relative z-10">

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">

          <div className="flex items-start gap-4">

            {/* Project Icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10">
              <Shield
                size={28}
                className="text-cyan-400"
              />
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
                {category}
              </p>

              <h3 className="mt-2 text-3xl font-bold text-white">
                {name}
              </h3>
            </div>

          </div>

          {/* Status */}
          <span className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {status}
          </span>

        </div>

        {/* Featured Badge */}
        {featured && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
            ⭐ Featured Project
          </div>
        )}

        {/* Tagline */}
        <h4 className="mt-6 text-xl font-semibold leading-relaxed text-slate-100">
          {tagline}
        </h4>

        {/* Description */}
        <p className="mt-4 max-w-3xl leading-7 text-slate-400">
          {description}
        </p>

        {/* ThreatFusion Dashboard */}
        {featured && (
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-cyan-400/20 bg-slate-950/70 shadow-[0_0_40px_rgba(34,211,238,0.08)]">

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-purple-500/10" />

            <img
              src="/images/threatfusion-dashboard.png"
              alt="ThreatFusion cybersecurity dashboard"
              className="relative w-full rounded-2xl object-cover transition duration-500 hover:scale-[1.02]"
            />

          </div>
        )}

        {/* IOC Investigation Screenshot */}
        {featured && (
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-cyan-400/20 bg-slate-950/70">

            <div className="mb-3 px-4 pt-4">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                IOC Investigation
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Indicator management and risk analysis workflow
              </p>

            </div>

            <img
              src="/images/threatfusion-ioc.png"
              alt="ThreatFusion IOC management interface"
              className="w-full rounded-b-2xl object-cover transition duration-500 hover:scale-[1.02]"
            />

          </div>
        )}

        {/* Features */}
        <div className="mt-8">

          <h5 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Key Capabilities
          </h5>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">

            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 text-sm text-slate-300"
              >
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-cyan-400"
                />

                {feature}
              </div>
            ))}

          </div>

        </div>

        {/* Integrations */}
        {integrations?.length > 0 && (
          <div className="mt-8">

            <h5 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Intelligence Integrations
            </h5>

            <div className="mt-3 flex flex-wrap gap-2">

              {integrations.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-purple-400/20 bg-purple-400/10 px-3 py-1.5 text-sm text-purple-300"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>
        )}

        {/* Tech Stack */}
        <div className="mt-8">

          <h5 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Technology Stack
          </h5>

          <div className="mt-3 flex flex-wrap gap-2">

            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-sm text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {technology}
              </span>
            ))}

          </div>

        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center gap-3">

          {/* ThreatFusion Live Demo */}
          <a
            href="https://threatfusion-frontend.onrender.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Live Demo
            <ExternalLink size={17} />
          </a>

          {/* ThreatFusion GitHub */}
          <a
            href="https://github.com/Gurjar-9983/ThreatFusion"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            GitHub
            <ExternalLink size={17} />
          </a>

          {/* Case Study */}
          <a
            href="#threatfusion-case-study"
            className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-slate-400 transition hover:text-cyan-400"
          >
            View Case Study
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>
    </motion.article>
  );
};

export default ProjectCard;