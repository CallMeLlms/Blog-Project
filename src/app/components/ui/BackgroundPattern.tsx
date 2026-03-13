"use client";

export default function BackgroundPattern() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none grid-bg-pattern"
      aria-hidden="true"
    >
      {/* Radial glow accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl" />
    </div>
  );
}
