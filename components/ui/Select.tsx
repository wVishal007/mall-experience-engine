"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { forwardRef, SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm text-text-secondary">{label}</label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={cn(
              "w-full bg-transparent border-b border-white/20 py-3 text-white appearance-none cursor-pointer",
              "focus:outline-none focus:border-accent-gold transition-colors duration-200",
              "pr-8",
              className,
            )}
            {...props}
          >
            <option value="" className="bg-background-dark">
              Select an option
            </option>
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-background-dark"
              >
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-0 bottom-3 w-5 h-5 text-text-secondary pointer-events-none" />
        </div>
      </div>
    );
  },
);

Select.displayName = "Select";
