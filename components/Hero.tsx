"use client";
import { motion } from "framer-motion";
import { Terminal, Cpu, Layout, Code2 } from "lucide-react";

const techStack = [
  { name: "Next.js", icon: <Layout className="w-5 h-5" /> },
  { name: "React", icon: <Code2 className="w-5 h-5" /> },
  { name: "Tailwind", icon: <Terminal className="w-5 h-5" /> },
  { name: "Framer Motion", icon: <Cpu className="w-5 h-5" /> },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-20">
      {/* Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]">
        <div className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="container relative z-10 px-6 text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 mb-6"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">
            Available for new opportunities
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500"
        >
          Frontend Engineer <br />
          Crafting Digital Products
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-2xl text-lg text-slate-400 mb-10"
        >
          Specializing in building high-performance web applications with
          Next.js. Focused on clean code, interactive interfaces, and seamless
          user experiences.
        </motion.p>

        {/* Tech Stack Floating Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              whileHover={{ y: -5, scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm"
            >
              <span className="text-blue-400">{tech.icon}</span>
              <span className="text-sm font-medium text-slate-200">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
      >
        <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex justify-center p-1">
          <div className="w-1 h-2 bg-blue-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
