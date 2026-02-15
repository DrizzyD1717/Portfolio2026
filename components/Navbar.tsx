"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const navItems = ["Experience", "About", "Projects",  "Contact"];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-6 py-3 backdrop-blur-md"
    >
      <ul className="flex items-center gap-8 text-sm font-medium">
        {navItems.map((item) => (
          <li key={item}>
            <Link
              href={`#${item.toLowerCase()}`}
              className="transition-colors hover:text-blue-400"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
