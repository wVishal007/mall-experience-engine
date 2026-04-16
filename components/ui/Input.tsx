"use client";

import { cn } from "@/lib/utils";
import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm text-text-secondary">{label}</label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-text-muted",
            "focus:outline-none focus:border-accent-gold transition-colors duration-200",
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);

Input.displayName = "Input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm text-text-secondary">{label}</label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-text-muted resize-none",
            "focus:outline-none focus:border-accent-gold transition-colors duration-200",
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
