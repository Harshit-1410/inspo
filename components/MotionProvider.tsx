"use client";

import React, { useEffect, useState, useCallback, createContext, useContext } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type ChromeTheme = "light" | "dark";

interface AppContextValue {
  chromeTheme: ChromeTheme;
  scrollProgress: number;
  isFooterVisible: boolean;
  openContact: (presetService?: string) => void;
  closeContact: () => void;
  isContactOpen: boolean;
  presetService: string;
  isMenuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  scrollToTarget: (selector: string) => void;
}

const AppContext = createContext<AppContextValue>({
  chromeTheme: "light",
  scrollProgress: 0,
  isFooterVisible: false,
  openContact: () => {},
  closeContact: () => {},
  isContactOpen: false,
  presetService: "",
  isMenuOpen: false,
  setMenuOpen: () => {},
  scrollToTarget: () => {},
});

export function useAppContext() {
  return useContext(AppContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [chromeTheme, setChromeTheme] = useState<ChromeTheme>("light");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [presetService, setPresetService] = useState("");
  const [isMenuOpen, setMenuOpen] = useState(false);
  const lenisRef = React.useRef<Lenis | null>(null);

  const openContact = useCallback((service = "") => {
    setPresetService(service);
    setMenuOpen(false);
    setIsContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setIsContactOpen(false);
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    setMenuOpen(false);
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Lock Lenis when modals open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (isContactOpen || isMenuOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isContactOpen, isMenuOpen]);

  // Global ESC key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsContactOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
    }

    const tickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };
    if (lenis) {
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const updateScrollState = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const pct = docHeight > 0 ? Math.max(0, Math.min(100, Math.round((y / docHeight) * 100))) : 0;
      setScrollProgress(pct);
      setIsFooterVisible(pct >= 96);

      // Determine active chrome contrast theme from [data-chrome] bands
      const probeY = 92;
      const bands = document.querySelectorAll<HTMLElement>("[data-chrome]");
      let active: ChromeTheme = "light";
      bands.forEach((band) => {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const val = band.getAttribute("data-chrome");
          if (val === "dark" || val === "light") active = val;
        }
      });
      setChromeTheme(active);
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    updateScrollState();

    // Refresh ScrollTrigger once fonts settle
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (lenis) {
        gsap.ticker.remove(tickerFn);
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        chromeTheme,
        scrollProgress,
        isFooterVisible,
        openContact,
        closeContact,
        isContactOpen,
        presetService,
        isMenuOpen,
        setMenuOpen,
        scrollToTarget,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
