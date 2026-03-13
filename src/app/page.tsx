"use client";

import { motion } from "motion/react";
import { ArrowRight, Sparkles, Layers, Zap } from "lucide-react";
import Link from "next/link";
import PageWrapper from "./components/ui/PageWrapper";
import Button from "./components/ui/Button";

export default function Home() {
  const titleWords = ["Create", "Stunning", "Blogs", "with", "AI"];

  return (
    <PageWrapper>
      {/* ── Hero Section ─────────────────────────────────────── */}
      <section className="min-h-screen flex items-end lg:items-center px-6 lg:px-16 pb-20 lg:pb-0 pt-24">
        <div className="max-w-5xl mx-auto w-full">
          <div className="overflow-hidden">
            <motion.h1
              className="font-heading font-bold text-base-100 leading-[1.05]
                         text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[110px]"
            >
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  className={`inline-block mr-[0.25em] ${
                    word === "AI" ? "gradient-text" : ""
                  }`}
                  initial={{ y: 100, opacity: 0, filter: "blur(12px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2 + i * 0.08,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          <motion.p
            className="mt-6 text-lg sm:text-xl lg:text-2xl font-body text-base-400 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Generate beautifully structured blog posts in seconds.
            Powered by Gemini AI.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/blogs">
              <Button size="lg" variant="primary">
                Start Creating
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/blogsCreated">
              <Button size="lg" variant="secondary">
                Browse Blogs
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Features Section ─────────────────────────────────── */}
      <section className="py-32 px-6 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="font-heading font-bold text-3xl sm:text-4xl text-base-100 mb-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            How it works
          </motion.h2>
          <motion.p
            className="text-base-400 font-body text-center mb-16 max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Three simple steps to publish professional blog content
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "Describe your topic",
                desc: "Enter a title, pick categories, and add optional instructions for the AI.",
                color: "text-primary-400",
              },
              {
                icon: Zap,
                title: "AI generates it",
                desc: "Gemini AI crafts a structured blog with introduction, sections, and conclusion.",
                color: "text-accent-400",
              },
              {
                icon: Layers,
                title: "Preview & save",
                desc: "Review the generated content, make edits if needed, and save to your collection.",
                color: "text-cyan-400",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                className="glass-card p-6 text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 ${feature.color}
                              group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-base-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm font-body text-base-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-base-500">
            © {new Date().getFullYear()} Bloggemi. Built with Next.js & Gemini AI.
          </p>
          <div className="flex gap-6">
            <Link
              href="/blogs"
              className="text-xs font-body text-base-500 hover:text-base-300 transition-colors"
            >
              Create
            </Link>
            <Link
              href="/blogsCreated"
              className="text-xs font-body text-base-500 hover:text-base-300 transition-colors"
            >
              Blogs
            </Link>
          </div>
        </div>
      </footer>
    </PageWrapper>
  );
}
