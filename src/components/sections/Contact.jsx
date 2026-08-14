
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ExternalLink,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:techbook9983@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white lg:px-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Let's Connect
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-400">
            Interested in cybersecurity, threat intelligence, or
            collaborating on a project? Feel free to reach out.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid gap-8 lg:grid-cols-2">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-400/20 bg-white/5 p-8 backdrop-blur-md"
          >
            <h3 className="text-2xl font-bold text-white">
              Let's build something secure.
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              I'm interested in cybersecurity internships,
              threat intelligence, and practical security projects.
            </p>

            {/* Contact Information */}
            <div className="mt-8 space-y-5">

              {/* Email */}
              <a
                href="mailto:techbook9983@gmail.com"
                className="flex items-center gap-4 text-slate-300 transition hover:text-cyan-400"
              >
                <Mail
                  className="text-cyan-400"
                  size={22}
                />

                <span>
                  techbook9983@gmail.com
                </span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 text-slate-300">
                <MapPin
                  className="text-cyan-400"
                  size={22}
                />

                <span>
                  Jaipur, Rajasthan, India
                </span>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-8 flex gap-4">

              {/* GitHub */}
              <a
                 href="https://github.com/Gurjar-9983"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="rounded-xl border border-slate-700 p-3 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                 aria-label="GitHub"
                title="GitHub"
               >
                <FaGithub size={21} />
              </a>

              {/* LinkedIn */}
              <a
                 href="https://www.linkedin.com/in/komal-gurjar-1b6546326/"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="rounded-xl border border-slate-700 p-3 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                 aria-label="LinkedIn"
                 title="LinkedIn"
               >
                <FaLinkedinIn size={21} />
              </a>

            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-400/20 bg-white/5 p-8 backdrop-blur-md"
          >
            <h3 className="text-2xl font-bold">
              Send a Message
            </h3>

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              {/* Name */}
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
              />

              {/* Email */}
              <input
                name="email"
                type="email"
                placeholder="Your Email"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
              />

              {/* Message */}
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
              />

              {/* Send Button */}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Send Message
                <Send size={17} />
              </button>

            </form>
          </motion.div>

        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Komal Gurjar. Built with React,
          Tailwind CSS & Framer Motion.
        </div>

      </div>
    </section>
  );
}

export default Contact;