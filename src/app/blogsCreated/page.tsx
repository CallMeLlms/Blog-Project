"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { motion } from "motion/react";
import PageWrapper from "@/app/components/ui/PageWrapper";
import Card from "@/app/components/ui/Card";
import Modal from "@/app/components/ui/Modal";
import Button from "@/app/components/ui/Button";
import { BlogDataTypes, SectionTypes } from "@/types/blog";
import { getAllBlogs } from "@/lib/blog-store";
import Link from "next/link";

export default function BlogsCreated() {
  const [blogs, setBlogs] = useState<BlogDataTypes[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<BlogDataTypes | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setBlogs(getAllBlogs());
  }, []);

  const openBlog = (blog: BlogDataTypes) => {
    setSelectedBlog(blog);
    setIsModalOpen(true);
  };

  return (
    <PageWrapper>
      {/* Reader Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        maxWidth="max-w-4xl"
      >
        {selectedBlog && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-body text-base-500 uppercase tracking-widest">
                {new Date(selectedBlog.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-base-100 mt-2">
                {selectedBlog.title}
              </h2>
            </div>

            <p className="font-body text-base-300 leading-relaxed text-base">
              {selectedBlog.introduction}
            </p>

            {selectedBlog.sections.map(
              (section: SectionTypes, i: number) => (
                <div key={i} className="space-y-2">
                  <h3 className="font-heading font-semibold text-lg text-base-200">
                    {section.heading}
                  </h3>
                  <p className="font-body text-base-400 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              )
            )}

            <p className="font-body text-base-300 leading-relaxed italic border-l-2 border-primary-500/30 pl-4">
              {selectedBlog.conclusion}
            </p>
          </div>
        )}
      </Modal>

      {/* ── Content ────────────────────────────────────────── */}
      <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-base-100 mb-2">
              Your Blogs
            </h1>
            <p className="font-body text-base-400">
              {blogs.length} {blogs.length === 1 ? "blog" : "blogs"} in your
              collection
            </p>
          </motion.div>

          {/* Blog Grid or Empty State */}
          {blogs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {blogs.map((blog, i) => (
                <Card
                  key={blog.id}
                  blog={blog}
                  index={i}
                  onClick={() => openBlog(blog)}
                />
              ))}
            </div>
          ) : (
            <motion.div
              className="flex flex-col items-center justify-center py-32 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                <FileText className="w-10 h-10 text-base-500" />
              </div>
              <h2 className="font-heading font-semibold text-xl text-base-200 mb-2">
                No blogs yet
              </h2>
              <p className="font-body text-sm text-base-500 mb-8 max-w-sm">
                Create your first AI-generated blog and it will appear here.
              </p>
              <Link href="/blogs">
                <Button variant="primary">Create Your First Blog</Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}