"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import PageWrapper from "@/app/components/ui/PageWrapper";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("Authentication is not yet connected. Coming soon!");
  };

  return (
    <PageWrapper showNav={false}>
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          className="glass-card p-8 sm:p-10 w-full max-w-md"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <Link
              href="/"
              className="font-heading font-bold text-xl text-base-100 hover:text-primary-400 transition-colors"
            >
              Bloggemi
            </Link>
            <h1 className="font-heading font-bold text-2xl text-base-100 mt-4">
              Welcome back
            </h1>
            <p className="font-body text-sm text-base-400 mt-1">
              Sign in to your account
            </p>
          </div>

          {/* Message */}
          {message && (
            <div className="mb-6 p-3 rounded-xl text-sm font-body bg-primary-500/10 text-primary-300 border border-primary-500/20">
              {message}
            </div>
          )}

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <Input
              label="Email"
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button type="submit" variant="primary" className="w-full">
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm font-body text-base-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/login/signup"
              className="text-primary-400 hover:text-primary-300 transition-colors font-medium"
            >
              Sign Up
            </Link>
          </p>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
