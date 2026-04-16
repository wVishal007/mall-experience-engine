"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  ReactNode,
} from "react";

type PresentationState = "entry" | "presenting" | "ended";

interface PresentationContextType {
  state: PresentationState;
  currentSlide: number;
  totalSlides: number;
  startPresentation: () => void;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  exitToWebsite: () => void;
  isTransitioning: boolean;
}

const PresentationContext = createContext<PresentationContextType | null>(null);

const TOTAL_SLIDES = 7;
const SLIDE_DURATION = 4000;

export function PresentationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PresentationState>("entry");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const startPresentation = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setState("presenting");
      setCurrentSlide(0);
      setIsTransitioning(false);
      document.body.style.overflow = "hidden";
    }, 600);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev >= TOTAL_SLIDES - 1) {
        return prev;
      }
      return prev + 1;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(Math.max(0, Math.min(TOTAL_SLIDES - 1, index)));
  }, []);

  const exitToWebsite = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setState("ended");
      setIsTransitioning(false);
      document.body.style.overflow = "";
    }, 800);
  }, []);

  useEffect(() => {
    if (state !== "presenting") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ":
        case "Enter":
          e.preventDefault();
          nextSlide();
          break;
        case "ArrowLeft":
        case "Backspace":
          e.preventDefault();
          prevSlide();
          break;
        case "Escape":
          e.preventDefault();
          exitToWebsite();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state, nextSlide, prevSlide, exitToWebsite]);

  return (
    <PresentationContext.Provider
      value={{
        state,
        currentSlide,
        totalSlides: TOTAL_SLIDES,
        startPresentation,
        nextSlide,
        prevSlide,
        goToSlide,
        exitToWebsite,
        isTransitioning,
      }}
    >
      {children}
    </PresentationContext.Provider>
  );
}

export function usePresentation() {
  const context = useContext(PresentationContext);
  if (!context) {
    throw new Error("usePresentation must be used within PresentationProvider");
  }
  return context;
}
