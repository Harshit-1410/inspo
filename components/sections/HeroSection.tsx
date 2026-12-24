"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircleButton } from "@/components/CircleButton";
import { useAppContext } from "@/components/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

const HERO_HOTSPOTS = [
  {
    id: "hs-web",
    x: "26%",
    y: "72%",
    title: "Crafted to Last",
    body: "Clean, fast websites engineered with measured structure and timeless typography so every page stays clear and maintainable.",
  },
  {
    id: "hs-auto",
    x: "61%",
    y: "76%",
    title: "Connected Workflows",
    body: "Custom software, CRM pipelines and practical automation replace disconnected spreadsheets with one reliable system.",
  },
] as const;

export function HeroSection() {
  const { scrollToTarget } = useAppContext();
  const [timeMode, setTimeMode] = useState<"day" | "night">("day");
  const [activeTip, setActiveTip] = useState<{
    title: string;
    body: string;
    x: number;
    y: number;
  } | null>(null);

  const areaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const area = areaRef.current;
      const bg = bgRef.current;
      const content = contentRef.current;
      if (!area || !bg || !content) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      // Subtle intro reveal
      gsap.fromTo(
        content.querySelectorAll("[data-hero-reveal]"),
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.1,
        }
      );

      // Scroll-scrubbed parallax + zoom matching original hero-scroll-area
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      tl.to(
        content,
        {
          y: () => -window.innerHeight * 0.42,
          ease: "power1.inOut",
          duration: 0.6,
        },
        0
      )
        .to(
          bg,
          {
            scale: 1.38,
            transformOrigin: "50% 72%",
            ease: "power2.in",
            duration: 0.9,
          },
          0.1
        );
    }, areaRef);

    return () => ctx.revert();
  }, []);

  const isDay = timeMode === "day";

  return (
    <section
      id="hero"
      data-section="S01"
      data-chrome={isDay ? "dark" : "light"}
      className="relative bg-[#241e1a]"
    >
      {/* Long sticky scroll container matching original hero-scroll-area */}
      <div
        ref={areaRef}
        className="relative h-[195vh] lg:h-[260vh]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          {/* Background day/night studio photography */}
          <div
            ref={bgRef}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src="/images/hero-day.jpg"
              alt="CloudBrick Studio sunlit travertine architectural pavilion in Vadodara"
              className={`img-cover absolute inset-0 transition-opacity duration-700 ${
                isDay ? "opacity-100" : "opacity-0"
              }`}
              style={{ objectPosition: "50% 58%" }}
            />
            <img
              src="/images/hero-night.jpg"
              alt="CloudBrick Studio minimalist pavilion illuminated at twilight"
              className={`img-cover absolute inset-0 transition-opacity duration-700 ${
                !isDay ? "opacity-100" : "opacity-0"
              }`}
              style={{ objectPosition: "50% 58%" }}
              onError={(e) => {
                // Graceful twilight treatment until hero-night image lands
                e.currentTarget.style.display = "none";
              }}
            />

            {/* Soft top gradient for crisp display typography contrast */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-700 ${
                isDay
                  ? "bg-gradient-to-b from-[#d8d3c9]/45 via-transparent to-[#241e1a]/38"
                  : "bg-gradient-to-b from-[#161311]/70 via-[#161311]/25 to-[#161311]/60"
              }`}
            />

            {/* Architectural pulsing hotspots (desktop) */}
            <div className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
              {HERO_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  aria-label={spot.title}
                  onMouseEnter={(e) =>
                    setActiveTip({
                      title: spot.title,
                      body: spot.body,
                      x: e.clientX,
                      y: e.clientY,
                    })
                  }
                  onMouseMove={(e) =>
                    setActiveTip((prev) =>
                      prev ? { ...prev, x: e.clientX, y: e.clientY } : null
                    )
                  }
                  onMouseLeave={() => setActiveTip(null)}
                  onFocus={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setActiveTip({
                      title: spot.title,
                      body: spot.body,
                      x: r.left + r.width / 2,
                      y: r.top,
                    });
                  }}
                  onBlur={() => setActiveTip(null)}
                  style={{ left: spot.x, top: spot.y }}
                  className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-[46px] h-[46px] rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  <span className="pin-pulse-ring absolute inset-0 rounded-full border border-[#f4f0e8]/80" />
                  <span className="relative w-[30px] h-[30px] rounded-full border border-[#f4f0e8] bg-[#241e1a]/25 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="w-[5px] h-[5px] rounded-full bg-[#f4f0e8]" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Centered editorial title & tagline */}
          <div
            ref={contentRef}
            className={`relative z-20 h-full w-full flex flex-col items-center pt-[124px] lg:pt-[52px] px-[23px] lg:px-[43px] transition-colors duration-700 ${
              isDay ? "text-[#2a231e]" : "text-[#f4f0e8]"
            }`}
          >
            <div className="flex flex-col items-center text-center max-w-[920px] w-full">
              <h1
                data-hero-reveal
                className="font-display text-[76px] sm:text-[118px] lg:text-[168px] leading-[0.86] tracking-[-0.025em] uppercase select-none"
              >
                CloudBrick
                <br />
                Studio
              </h1>

              <span
                data-hero-reveal
                className="font-script text-[58px] sm:text-[82px] lg:text-[108px] leading-[0.95] mt-[2px] lg:-mt-[10px] -rotate-[3deg] select-none"
              >
                Vadodara
              </span>
            </div>

            {/* Split tagline with live By Day / By Night switcher */}
            <div
              data-hero-reveal
              className="mt-[28px] lg:mt-[34px] w-full max-w-[806px] flex items-center justify-between gap-[12px]"
            >
              <span className="font-display text-[24px] lg:text-[36px] leading-none uppercase tracking-[-0.01em]">
                Built
              </span>

              <div
                className="hidden sm:flex items-center gap-[14px]"
                role="group"
                aria-label="Hero daylight toggle"
              >
                <button
                  type="button"
                  onClick={() => setTimeMode("day")}
                  aria-pressed={isDay}
                  className={`label-micro cursor-pointer transition-opacity duration-300 ${
                    isDay ? "opacity-100" : "opacity-35 hover:opacity-80"
                  }`}
                >
                  By Day
                </button>
                <span
                  aria-hidden="true"
                  className={`block w-[46px] h-[1px] ${
                    isDay ? "bg-[#2a231e]/40" : "bg-[#f4f0e8]/40"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setTimeMode("night")}
                  aria-pressed={!isDay}
                  className={`label-micro cursor-pointer transition-opacity duration-300 ${
                    !isDay ? "opacity-100" : "opacity-35 hover:opacity-80"
                  }`}
                >
                  By Night
                </button>
              </div>

              <span className="font-display text-[24px] lg:text-[36px] leading-none uppercase tracking-[-0.01em] text-right">
                To Scale
              </span>
            </div>
          </div>

          {/* S02 Circle CTA centered near bottom edge of sticky hero */}
          <div
            data-section="S02"
            className="absolute bottom-[38px] lg:bottom-[46px] left-1/2 -translate-x-1/2 z-30"
          >
            <CircleButton
              label="Explore our services"
              tone="light"
              size="lg"
              className="bg-[#241e1a]/28 backdrop-blur-[2px]"
              onClick={() => scrollToTarget("#services")}
            />
          </div>
        </div>
      </div>

      {/* Floating glass-free crisp editorial tooltip */}
      {activeTip && (
        <div
          role="tooltip"
          style={{
            left: Math.min(activeTip.x + 22, typeof window !== "undefined" ? window.innerWidth - 310 : activeTip.x),
            top: Math.max(activeTip.y - 24, 24),
          }}
          className="fixed z-50 w-[280px] bg-[#f1eae0] text-[#2a231e] rounded-[5px] p-[22px] shadow-xl pointer-events-none border border-[#2a231e]/10"
        >
          <p className="font-display text-[24px] leading-[1.0] uppercase mb-[8px]">
            {activeTip.title}
          </p>
          <p className="body-copy text-[#5c5147]">{activeTip.body}</p>
        </div>
      )}
    </section>
  );
}
