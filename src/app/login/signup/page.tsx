"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import PageWrapper from "@/app/components/ui/PageWrapper";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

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
              Create an account
            </h1>
            <p className="font-body text-sm text-base-400 mt-1">
              Get started with Bloggemi
            </p>
          </div>

          {/* Messages */}
          {message && (
            <div className="mb-6 p-3 rounded-xl text-sm font-body bg-primary-500/10 text-primary-300 border border-primary-500/20">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-6 p-3 rounded-xl text-sm font-body bg-error/10 text-error border border-error/20">
              {error}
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

            <Input
              label="Confirm Password"
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <Button type="submit" variant="primary" className="w-full">
              Sign Up
            </Button>
          </form>

          <p className="mt-6 text-center text-sm font-body text-base-400">
            Already have an account?{" "}
            <Link
              href="/login/signin"
              className="text-primary-400 hover:text-primary-300 transition-colors font-medium"
            >
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </PageWrapper>
  );
}