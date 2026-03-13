"use client";

import { motion } from "motion/react";
import { X } from "lucide-react";

type BadgeProps = {
  label: string;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  variant?: "default" | "selected";
};

export default function Badge({
  label,
  removable = false,
  onRemove,
  onClick,
  variant = "default",
}: BadgeProps) {
  const isSelected = variant === "selected";

  return (
    <motion.div
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-body text-sm font-medium
        transition-all duration-200 cursor-pointer select-none
        ${
          isSelected
            ? "bg-primary-600/20 text-primary-300 border border-primary-500/30"
            : "bg-white/5 text-base-300 border border-white/10 hover:bg-white/10 hover:text-base-100"
        }
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      layout
    >
      <span>{label}</span>
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="p-0.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={`Remove ${label}`}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.div>
  );
}
