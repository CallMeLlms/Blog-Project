"use client";

import Link from "next/link";
import { X } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
}

export default function DrawerNavBar({
  isOpen,
  onClose,
  items,
}: {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 sm:hidden"
      onClick={onClose}
    >
      {/* Drawer */}
      <div
        className="absolute top-0 right-0 w-64 h-full bg-[rgba(41,41,41,0.95)] shadow-lg p-6 flex flex-col space-y-6 animate-slide-in"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {/* Close Button */}
        <button
          className="self-end text-white"
          onClick={onClose}
        >
          <X size={28} />
        </button>

        {/* Drawer Items */}
        <ul className="flex flex-col space-y-4 mt-6">
          {items.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="block text-white font-regular font-open px-3 py-2 rounded-md font-medium hover:bg-white/10 transition"
                onClick={onClose}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
