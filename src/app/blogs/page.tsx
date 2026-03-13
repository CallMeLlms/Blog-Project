"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import PageWrapper from "../components/ui/PageWrapper";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import Loader from "../components/ui/Loader";
import { AiRespond, SectionTypes } from "@/types/blog";
import { saveBlog } from "@/lib/blog-store";

const CATEGORIES = ["General", "Techy", "Business", "Emotional"];

export default function Blogs() {
  // Form state
  const [blogTitle, setBlogTitle] = useState("");
  const [availableCategories, setAvailableCategories] = useState(CATEGORIES);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [step, setStep] = useState<1 | 2>(1);

  // Step 2 state
  const [additionalContent, setAdditionalContent] = useState("");
  const [aiInstructions, setAiInstructions] = useState("");

  // Generation state
  const [isLoading, setIsLoading] = useState(false);
  const [generatedBlog, setGeneratedBlog] = useState<AiRespond | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  // Category management
  const addCategory = (cat: string) => {
    setSelectedCategories((prev) => [...prev, cat]);
    setAvailableCategories((prev) => prev.filter((c) => c !== cat));
  };

  const removeCategory = (cat: string) => {
    setAvailableCategories((prev) => [...prev, cat]);
    setSelectedCategories((prev) => prev.filter((c) => c !== cat));
  };

  // Form validation
  const canProceed = blogTitle.trim().length > 0;

  // Generate blog
  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: {
            title: blogTitle,
            content: selectedCategories,
            additionalBlogContent: additionalContent,
            aiInstructions: aiInstructions,
          },
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setGeneratedBlog(data.output);
        setShowPreview(true);
      } else {
        console.error("Generation error:", data.error);
        setSaveMessage("Failed to generate blog. Please try again.");
      }
    } catch (err) {
      console.error("Network error:", err);
      setSaveMessage("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  // Save blog
  const handleSave = () => {
    if (!generatedBlog) return;
    saveBlog(blogTitle, generatedBlog);
    setSaveMessage("Blog saved successfully!");
    setShowPreview(false);

    // Reset form
    setBlogTitle("");
    setSelectedCategories([]);
    setAvailableCategories(CATEGORIES);
    setAdditionalContent("");
    setAiInstructions("");
    setStep(1);
    setGeneratedBlog(null);
  };

  return (
    <PageWrapper>
      <Loader loading={isLoading} text="AI is crafting your blog..." />

      {/* Preview Modal */}
      <Modal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title="Generated Blog Preview"
        maxWidth="max-w-4xl"
      >
        {generatedBlog && (
          <div className="space-y-6">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-base-100">
              {generatedBlog.title}
            </h2>

            <p className="font-body text-base-300 leading-relaxed">
              {generatedBlog.introduction}
            </p>

            {generatedBlog.sections?.map((sec: SectionTypes, i: number) => (
              <div key={i} className="space-y-2">
                <h3 className="font-heading font-semibold text-lg text-base-200">
                  {sec.heading}
                </h3>
                <p className="font-body text-base-400 leading-relaxed">
                  {sec.content}
                </p>
              </div>
            ))}

            <p className="font-body text-base-300 leading-relaxed italic">
              {generatedBlog.conclusion}
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
              <Button
                variant="ghost"
                onClick={() => setShowPreview(false)}
              >
                Discard
              </Button>
              <Button variant="primary" onClick={handleSave}>
                Save Blog
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── Main Form ──────────────────────────────────────── */}
      <div className="min-h-screen flex items-center justify-center px-4 py-24">
        <div className="glass-card p-8 sm:p-10 w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-base-100 mb-2">
              Generate your blog
            </h1>
            <p className="font-body text-sm text-base-400">
              {step === 1
                ? "Choose a title and categories"
                : "Add details and instructions"}
            </p>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            <div
              className={`flex-1 h-1 rounded-full transition-colors duration-300 ${
                step >= 1 ? "bg-primary-500" : "bg-white/10"
              }`}
            />
            <div
              className={`flex-1 h-1 rounded-full transition-colors duration-300 ${
                step >= 2 ? "bg-primary-500" : "bg-white/10"
              }`}
            />
          </div>

          {/* Success message */}
          {saveMessage && (
            <div
              className={`mb-6 p-3 rounded-xl text-sm font-body ${
                saveMessage.includes("success")
                  ? "bg-success/10 text-success border border-success/20"
                  : "bg-error/10 text-error border border-error/20"
              }`}
            >
              {saveMessage}
            </div>
          )}

          {step === 1 ? (
            /* ── Step 1: Title & Categories ─────────────── */
            <div className="space-y-6">
              <Input
                label="Blog Title"
                id="blog-title"
                placeholder="Enter your blog title"
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
              />

              {/* Available categories */}
              <div>
                <label className="block text-sm font-medium text-base-300 mb-3 font-body">
                  Categories
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableCategories.map((cat) => (
                    <Badge
                      key={cat}
                      label={cat}
                      variant="default"
                      onClick={() => addCategory(cat)}
                    />
                  ))}
                </div>
              </div>

              {/* Selected categories drop zone */}
              {selectedCategories.length > 0 && (
                <div className="min-h-[48px] border border-dashed border-white/10 rounded-xl p-3 flex flex-wrap gap-2">
                  {selectedCategories.map((cat) => (
                    <Badge
                      key={cat}
                      label={cat}
                      variant="selected"
                      removable
                      onRemove={() => removeCategory(cat)}
                    />
                  ))}
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  variant="secondary"
                  disabled={!canProceed}
                  onClick={() => setStep(2)}
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            /* ── Step 2: Additional Details ─────────────── */
            <form onSubmit={handleGenerate} className="space-y-6">
              <Textarea
                label="Additional Content"
                id="additional-content"
                placeholder="Extra context or content to include..."
                rows={3}
                value={additionalContent}
                onChange={(e) => setAdditionalContent(e.target.value)}
              />

              <Textarea
                label="AI Instructions"
                id="ai-instructions"
                placeholder="Specific instructions for the AI..."
                rows={3}
                value={aiInstructions}
                onChange={(e) => setAiInstructions(e.target.value)}
              />

              <div className="flex justify-between">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setStep(1)}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                <Button type="submit" variant="primary">
                  Generate Blog
                  <Sparkles className="w-4 h-4" />
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}