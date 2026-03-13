"use client";

import { BlogDataTypes, AiRespond } from "@/types/blog";
import { MOCK_BLOGS } from "./mock-data";

const STORAGE_KEY = "bloggemi_blogs";

function getStoredBlogs(): BlogDataTypes[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setStoredBlogs(blogs: BlogDataTypes[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

/** Returns all blogs: stored (user-created) + mock data */
export function getAllBlogs(): BlogDataTypes[] {
  const stored = getStoredBlogs();
  // If user hasn't saved any, show mock data as examples
  if (stored.length === 0) return MOCK_BLOGS;
  return stored;
}

/** Save a new blog from AI response */
export function saveBlog(title: string, aiResponse: AiRespond): BlogDataTypes {
  const blog: BlogDataTypes = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    title,
    introduction: aiResponse.introduction,
    sections: aiResponse.sections,
    conclusion: aiResponse.conclusion,
  };

  const stored = getStoredBlogs();
  const updated = [blog, ...stored];
  setStoredBlogs(updated);
  return blog;
}

/** Delete a blog by id */
export function deleteBlog(id: string): void {
  const stored = getStoredBlogs();
  setStoredBlogs(stored.filter((b) => b.id !== id));
}
