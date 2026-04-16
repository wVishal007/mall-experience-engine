"use client";

import { createContext, useContext, useState, useCallback, useEffect, useRef, ReactNode } from "react";

type State = "entry" | "presenting" | "ended";

interface ContextType {
  state: State;
  current: number;
  total: number;
  start: () => void;
  next: () => void;
  prev: () => void;
  exit: () => void;
}

const ctx = createContext<ContextType | null>(null);
const TOTAL = 7;
const DURATION = 5000;

export function Provider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>("presenting");
  const [current, setCurrent] = useState(0);
  const started = useRef(false);

  const start = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setCurrent(0);
    setState("presenting");
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    start();
  }, [start]);

  const next = useCallback(() => {
    setCurrent(c => c >= TOTAL - 1 ? c : c + 1);
  }, []);

  const prev = useCallback(() => {
    setCurrent(c => Math.max(0, c - 1));
  }, []);

  const exit = useCallback(() => {
    setState("ended");
    document.body.style.overflow = "";
  }, []);

  return (
    <ctx.Provider value={{ state, current, total: TOTAL, start, next, prev, exit }}>
      {children}
    </ctx.Provider>
  );
}

export function usePres() {
  const c = useContext(ctx);
  if (!c) throw new Error("missing provider");
  return c;
}

export { DURATION };
