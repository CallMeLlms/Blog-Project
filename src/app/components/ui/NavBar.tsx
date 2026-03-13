"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const NAV_ITEMS = [
  { name: "Create", href: "/blogs" },
  { name: "My Blogs", href: "/blogsCreated" },
  { name: "Sign In", href: "/login/signin" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="glass-card flex items-center h-14 px-6"
      initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Logo */}
      <div className="flex-1">
        <Link
          href="/"
          className="text-base-100 font-heading font-bold tracking-tight text-lg
                     hover:text-primary-400 transition-colors duration-200"
        >
          Bloggemi
        </Link>
      </div>

      {/* Desktop Nav */}
      <ul className="hidden md:flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className="text-base-300 font-body text-sm font-medium px-4 py-2 rounded-lg
                         hover:text-base-100 hover:bg-white/5 transition-all duration-200"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden relative z-50 p-2 rounded-lg hover:bg-white/5 transition-colors focus-ring"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-5 h-5 text-base-100" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="w-5 h-5 text-base-100" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="absolute top-[calc(100%+8px)] right-4 left-4 glass-card p-3 flex flex-col gap-1"
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="block text-base-200 font-body text-sm font-medium px-4 py-3 rounded-lg
                             hover:text-base-100 hover:bg-white/5 transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
