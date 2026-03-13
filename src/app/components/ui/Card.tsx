"use client";

import { motion } from "motion/react";
import { BlogDataTypes } from "@/types/blog";

type CardProps = {
  blog: BlogDataTypes;
  index?: number;
  onClick?: () => void;
};

export default function Card({ blog, index = 0, onClick }: CardProps) {
  return (
    <motion.article
      className="glass-card p-5 cursor-pointer group w-full
                 hover:border-primary-500/20 transition-colors duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
        boxShadow: "0 8px 40px rgba(99, 102, 241, 0.12)",
      }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {/* Category dot accent */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-glow" />
        <span className="text-xs font-body text-base-500 uppercase tracking-widest">
          Blog
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-heading font-semibold text-lg text-base-100 mb-3
                   group-hover:text-primary-300 transition-colors duration-300
                   line-clamp-2"
      >
        {blog.title}
      </h3>

      {/* Preview */}
      <p className="text-sm font-body text-base-400 line-clamp-3 leading-relaxed">
        {blog.introduction}
      </p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs font-body text-base-500">
          {new Date(blog.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <span
          className="text-xs font-body text-primary-400 opacity-0 group-hover:opacity-100
                     transition-opacity duration-300"
        >
          Read →
        </span>
      </div>
    </motion.article>
  );
}
