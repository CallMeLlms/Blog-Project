"use client";

import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-base-300 mb-2 font-body"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={`
            w-full px-4 py-2.5 rounded-xl font-body text-sm
            bg-white/5 text-base-100 placeholder-base-500
            border border-white/10
            focus:outline-none focus:border-primary-500/50 focus:bg-white/8
            focus:ring-2 focus:ring-primary-500/20
            transition-all duration-200
            ${error ? "border-error/50 focus:border-error/50 focus:ring-error/20" : ""}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-error font-body">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
