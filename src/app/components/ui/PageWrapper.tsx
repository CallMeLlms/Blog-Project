"use client";

import BackgroundPattern from "./BackgroundPattern";
import NavBar from "./NavBar";

type PageWrapperProps = {
  children: React.ReactNode;
  showNav?: boolean;
};

export default function PageWrapper({
  children,
  showNav = true,
}: PageWrapperProps) {
  return (
    <div className="min-h-screen w-full relative bg-base-950">
      <BackgroundPattern />

      {showNav && (
        <div className="fixed left-1/2 top-4 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
          <NavBar />
        </div>
      )}

      <main className="relative z-10">{children}</main>
    </div>
  );
}
