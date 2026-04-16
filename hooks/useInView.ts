"use client";

import { useRef, RefObject } from "react";
import { useInView as useFramerInView } from "framer-motion";

interface UseInViewOptions {
  once?: boolean;
  margin?: string;
  amount?: "some" | "all" | number;
}

export function useInView(
  options: UseInViewOptions = {},
): [RefObject<HTMLDivElement>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useFramerInView(ref, {
    once: options.once ?? true,
    amount: options.amount ?? "some",
  });

  return [ref, isInView];
}
