"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/DrizzyD1717",
      icon: <Github size={20} />,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/dari-olulana",
      icon: <Linkedin size={20} />,
    },
    {
      name: "Email",
      href: "mailto:dariolulana@gmail.com",
      icon: <Mail size={20} />,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 border-t border-slate-900"
    >
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Let&apos;s build something{" "}
            <span className="text-blue-500">together.</span>
          </h2>

          <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
            I&apos;m currently looking for new opportunities and collaborations
            in frontend development.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-6 py-3 text-white transition-all hover:border-blue-500/50 hover:bg-slate-800"
              >
                {social.icon}
                <span className="font-medium">{social.name}</span>
                <ArrowUpRight
                  size={16}
                  className="text-slate-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            ))}
          </div>
        </motion.div>

        <footer className="mt-24 text-sm text-slate-600">
          <p>
            © {new Date().getFullYear()} — Built with Next.js & Framer Motion
          </p>
        </footer>
      </div>
    </section>
  );
}
