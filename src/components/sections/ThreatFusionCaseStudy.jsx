
import { motion } from "framer-motion";
import {
  Shield,
  Search,
  Globe,
  Bug,
  Brain,
  FileText,
  Lock,
  Database,
  Server,
  Code2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const capabilities = [
  {
    icon: Search,
    title: "IOC Investigation",
    description:
      "Investigate IP addresses, domains, URLs, and file hashes through a centralized workflow.",
  },
  {
    icon: Globe,
    title: "Threat Intelligence",
    description:
      "Enrich investigations using external intelligence sources and bring relevant information into one workflow.",
  },
  {
    icon: Bug,
    title: "CVE Intelligence",
    description:
      "Explore vulnerability information and CVE intelligence to understand security risks.",
  },
  {
    icon: Brain,
    title: "AI-Assisted Analysis",
    description:
      "Use an AI analysis layer to transform collected threat information into easier-to-understand summaries.",
  },
  {
    icon: FileText,
    title: "PDF Reporting",
    description:
      "Generate structured cyber threat intelligence reports from investigation results.",
  },
  {
    icon: Lock,
    title: "Authentication",
    description:
      "Protected application workflows with registration, login, and authenticated access.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Add / Search IOC",
    description: "Start an investigation with an IP, domain, URL, or hash.",
  },
  {
    number: "02",
    title: "Enrich",
    description: "Collect relevant intelligence from connected sources.",
  },
  {
    number: "03",
    title: "Analyze",
    description: "Review threat indicators, scores, severity, and intelligence.",
  },
  {
    number: "04",
    title: "Investigate",
    description: "Combine the available information into an investigation.",
  },
  {
    number: "05",
    title: "Report",
    description: "Generate a structured intelligence report.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "SQLAlchemy",
  "JWT",
  "VirusTotal",
  "AbuseIPDB",
  "NVD",
  "ReportLab",
  "Git",
  "GitHub",
  "Render",
];

const challenges = [
  "Connecting frontend and backend systems through REST APIs.",
  "Implementing authentication and protected application workflows.",
  "Working with external threat-intelligence APIs and combining their information.",
  "Structuring cybersecurity data for investigation and reporting.",
  "Deploying the application and managing environment configuration outside localhost.",
];

const futureImprovements = [
  "Bulk IOC uploads and batch enrichment.",
  "MITRE ATT&CK mapping and investigation timelines.",
  "IOC relationship and correlation analysis.",
  "More threat-intelligence and malware-analysis sources.",
  "Advanced analyst roles, team workspaces, and collaboration.",
];

function ThreatFusionCaseStudy() {
  return (
    <section
      id="threatfusion-case-study"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white lg:px-20"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute left-0 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-[45%] h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
            <Shield size={17} />
            FEATURED CASE STUDY
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Threat Intelligence Platform
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
            ThreatFusion
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            A full-stack Cyber Threat Intelligence platform designed to
            centralize IOC investigation, threat intelligence enrichment,
            vulnerability intelligence, analysis, and reporting.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://threatfusion-frontend.onrender.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Live Platform
              <ArrowRight size={17} />
            </a>

            <a
              href="https://github.com/Gurjar-9983/ThreatFusion"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Source Code
              <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>

        {/* Project Screenshots */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid gap-6 lg:grid-cols-2"
        >
          <div className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-3 shadow-[0_0_45px_rgba(34,211,238,0.08)]">
            <img
              src="/images/threatfusion-dashboard.png"
              alt="ThreatFusion dashboard"
              className="w-full rounded-2xl object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-3 shadow-[0_0_45px_rgba(34,211,238,0.08)]">
            <img
              src="/images/threatfusion-ioc.png"
              alt="ThreatFusion IOC investigation interface"
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </motion.div>

        {/* Project Story */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              01 / THE PROBLEM
            </p>

            <h3 className="mt-4 text-3xl font-bold">
              Investigations can become fragmented.
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-800 bg-white/[0.03] p-8"
          >
            <p className="leading-8 text-slate-400">
              During a threat investigation, analysts may work with IP
              addresses, domains, URLs, file hashes, vulnerabilities, and
              intelligence from different sources. ThreatFusion was created
              to explore how these different pieces of information could be
              connected into one practical investigation workflow instead of
              remaining isolated across multiple tools.
            </p>
          </motion.div>

        </div>

        {/* Solution */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.03] p-8"
          >
            <p className="leading-8 text-slate-400">
              ThreatFusion brings IOC management, external threat intelligence,
              vulnerability intelligence, analysis, and reporting together in
              a centralized application. The goal is to turn scattered
              intelligence into a repeatable workflow:
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-semibold">
              {[
                "IOC",
                "Intelligence",
                "Analysis",
                "Investigation",
                "Report",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-cyan-300">
                    {item}
                  </span>

                  {index < 4 && (
                    <ArrowRight
                      size={16}
                      className="text-slate-600"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              02 / THE SOLUTION
            </p>

            <h3 className="mt-4 text-3xl font-bold">
              One investigation workflow.
            </h3>
          </motion.div>

        </div>

        {/* Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            03 / KEY CAPABILITIES
          </p>

          <h3 className="mt-4 text-3xl font-bold md:text-4xl">
            Built around the investigation workflow.
          </h3>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-800 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                    <Icon size={23} className="text-cyan-400" />
                  </div>

                  <h4 className="mt-5 text-xl font-bold">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            04 / INVESTIGATION WORKFLOW
          </p>

          <h3 className="mt-4 text-3xl font-bold md:text-4xl">
            From indicator to intelligence report.
          </h3>

          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {workflow.map((item) => (
              <div
                key={item.number}
                className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <span className="text-sm font-bold text-cyan-400">
                  {item.number}
                </span>

                <h4 className="mt-4 font-bold">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="flex items-center gap-3">
            <Code2 className="text-cyan-400" />
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              05 / TECHNOLOGY STACK
            </p>
          </div>

          <h3 className="mt-4 text-3xl font-bold">
            Technologies behind ThreatFusion.
          </h3>

          <div className="mt-8 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Architecture / Full Stack */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">

          <div className="rounded-3xl border border-slate-800 bg-white/[0.03] p-7">
            <Code2 className="text-cyan-400" size={26} />
            <h4 className="mt-5 text-xl font-bold">Frontend</h4>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              React-based application architecture with a responsive
              cybersecurity-focused interface and API-driven data flow.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-white/[0.03] p-7">
            <Server className="text-cyan-400" size={26} />
            <h4 className="mt-5 text-xl font-bold">Backend</h4>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Python backend services responsible for authentication,
              application logic, intelligence workflows, and API communication.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-white/[0.03] p-7">
            <Database className="text-cyan-400" size={26} />
            <h4 className="mt-5 text-xl font-bold">Data & Intelligence</h4>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Persistent security data combined with external threat
              intelligence and vulnerability information.
            </p>
          </div>

        </div>

        {/* Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 grid gap-12 lg:grid-cols-2"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              06 / CHALLENGES & LEARNING
            </p>

            <h3 className="mt-4 text-3xl font-bold">
              Building the system taught me how the pieces connect.
            </h3>

            <p className="mt-5 leading-8 text-slate-400">
              The most valuable part of ThreatFusion was learning how
              frontend, backend, databases, external APIs, authentication,
              security workflows, and deployment work together as one system.
            </p>
          </div>

          <div className="space-y-3">
            {challenges.map((challenge) => (
              <div
                key={challenge}
                className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-4"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-cyan-400"
                />

                <p className="text-sm leading-6 text-slate-300">
                  {challenge}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Future */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 rounded-3xl border border-purple-400/20 bg-purple-400/[0.03] p-8 lg:p-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">
            07 / FUTURE IMPROVEMENTS
          </p>

          <h3 className="mt-4 text-3xl font-bold">
            Where ThreatFusion can go next.
          </h3>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {futureImprovements.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-purple-400/10 bg-slate-950/40 p-4"
              >
                <ArrowRight
                  size={18}
                  className="mt-0.5 shrink-0 text-purple-300"
                />

                <p className="text-sm leading-6 text-slate-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Final Summary */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-slate-800 pt-12 text-center"
        >
          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-400">
            ThreatFusion started as a cybersecurity development project and
            evolved into a practical full-stack CTI application. The project
            helped me understand how cybersecurity intelligence, application
            development, APIs, databases, authentication, and deployment can
            work together in one system.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default ThreatFusionCaseStudy;