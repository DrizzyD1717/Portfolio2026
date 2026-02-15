"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Aureoo",
    description:
      "A high-performance brand platform for a creative agency, focusing on sleek aesthetics and fluid user experience.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://aureoo.vercel.app", // Replace with your link
    github: "https://github.com/DrizzyD1717/studio",
    image: "/aureoo.png", // Replace with your image path
  },
  {
    title: "Estate Studio",
    description:
      "High-end creative studio site with custom glassmorphism navigation and a bento-style responsive grid.",
    tech: ["React", "TypeScript", "Tailwind"],
    live: "https://estatestudio.vercel.app/",
    github: "https://github.com/DrizzyD1717/estatestudio",
    image: "/estate.png",
  },
  {
    title: "Modern E-commerce Store",
    description:
      "A full-featured storefront implementation with optimized product grids and responsive checkout flows.",
    tech: ["Next.js", "Lucide React", "UI/UX"],
    live: "https://boutique-rosy.vercel.app/",
    github: "https://github.com/DrizzyD1717/boutique",
    image: "/ecommerce.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Selected Work</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden hover:bg-slate-900/60 transition-all hover:border-blue-500/50"
            >
              {/* Image Container */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              </div>

              {/* Content Container */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] uppercase tracking-wider font-bold text-blue-300 bg-blue-500/10 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                  target="_blank"
                    href={project.live}
                    className="flex flex-1 items-center justify-center gap-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a
                  target="_blank"
                    href={project.github}
                    className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <Github size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
