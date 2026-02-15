"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I am a <span className="text-white font-medium">Frontend Engineer</span> focused on creating 
                interfaces that are not only visually striking but also technically optimized. 
                My approach combines clean architecture with fluid animations.
              </p>
              <p>
                I specialize in <span className="text-blue-400">Next.js and React</span>, leveraging 
                the latest features like Server Components and the App Router to build 
                fast, SEO-friendly applications.
              </p>
              <p>
                When I'm not coding, I'm usually exploring new design trends or 
                contributing to collaborative projects like <span className="text-white">Auroo</span>, 
                where I lead the frontend implementation.
              </p>
            </div>
          </motion.div>

          {/* Technical Skills Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-800 bg-slate-900/20 p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Technical Arsenal</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Architecture", skills: "Next.js, React" },
                { label: "Styling", skills: "Tailwind, CSS3" },
                { label: "Animation", skills: "Framer Motion" },
                { label: "Logic", skills: "TypeScript, JS" },
                { label: "Backend", skills: "MongoDB, APIs" },
                { label: "Tools", skills: "Git, Vercel" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-1">
                    {item.label}
                  </span>
                  <span className="text-slate-200">{item.skills}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}