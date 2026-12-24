"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PILLARS } from "@/lib/site-data";

gsap.registerPlugin(ScrollTrigger);

export function PillarsSection() {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const archTextRef = useRef<SVGTextElement>(null);
  const slideImgRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const count = PILLARS.length;

  // Curved arch text word-spacing scrub on scroll (matching original benefits-intro-w)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !archTextRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        archTextRef.current,
        { attr: { "letter-spacing": "0.5" } },
        {
          attr: { "letter-spacing": "6.5" },
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top 10%",
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Progress bar auto-advance (6s per slide)
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    gsap.killTweensOf(bar);
    const tween = gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 6,
        ease: "none",
        transformOrigin: "left center",
        onComplete: () => {
          setActive((prev) => (prev + 1) % count);
        },
      }
    );
    return () => {
      tween.kill();
    };
  }, [active, count]);

  // Animate slide image clip-path reveal on change
  useEffect(() => {
    const el = slideImgRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      el,
      { clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 118% 100%)" },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.9,
        ease: "power3.inOut",
      }
    );
  }, [active]);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActive((index + count) % count);
    setTimeout(() => setIsAnimating(false), 380);
  };

  const slide = PILLARS[active];

  return (
    <section
      id="pillars"
      ref={sectionRef}
      data-section="S03"
      data-chrome="dark"
      className="relative z-20 -mt-[42vh] lg:-mt-[58vh] bg-transparent"
    >
      {/* Top sandstone arch dome with curved display text */}
      <div className="relative bg-[#d8cfc2] arch-top pt-[110px] lg:pt-[180px] pb-[70px] lg:pb-[108px] px-[23px] lg:px-[43px] overflow-hidden">
        {/* Curved SVG title following the dome arc */}
        <div className="relative max-w-[1360px] mx-auto -mt-[80px] lg:-mt-[152px] mb-[26px] lg:mb-[44px] pointer-events-none select-none">
          <svg
            viewBox="0 0 1200 260"
            className="w-full h-auto overflow-visible"
            aria-label="Three pillars of CloudBrick"
          >
            <defs>
              <path
                id="cb-arch-curve"
                d="M 100,235 Q 600,15 1100,235"
                fill="none"
              />
            </defs>
            <text
              ref={archTextRef}
              fill="#2a231e"
              className="font-display uppercase"
              fontSize="44"
              textAnchor="middle"
            >
              <textPath href="#cb-arch-curve" startOffset="50%">
                Three Pillars of CloudBrick
              </textPath>
            </text>
          </svg>
        </div>

        {/* Center badge: VADODARA [CB mark] GUJARAT */}
        <div className="flex flex-col items-center gap-[28px] lg:gap-[42px]">
          <div className="flex items-center justify-center gap-[22px] lg:gap-[28.8px]">
            <span className="label-ui text-[#2a231e]">Vadodara</span>
            <img
              src="/images/cb-mark-dark.png"
              alt="CB monogram"
              className="w-[38px] h-[38px] lg:w-[44px] lg:h-[44px] object-contain"
            />
            <span className="label-ui text-[#2a231e]">Gujarat</span>
          </div>

          <div aria-hidden="true" className="w-[1px] h-[110px] lg:h-[180px] bg-[#2a231e]/25" />

          <p className="label-ui text-[#2a231e] text-center max-w-[230px] leading-[1.45]">
            Digital systems built to run
            <br />
            year after year
          </p>
        </div>
      </div>

      {/* Main 3-pillar interactive slider */}
      <div className="bg-[#d8cfc2] min-h-[780px] lg:min-h-[900px] px-[23px] lg:px-[180px] pb-[88px] lg:pb-[108px] flex flex-col justify-between items-center text-center">
        {/* Giant condensed uppercase pillar headline */}
        <div className="pt-[24px] lg:pt-[18px] w-full">
          <h2 className="font-display text-[64px] sm:text-[108px] lg:text-[168px] leading-[0.88] tracking-[-0.024em] text-[#2a231e] uppercase">
            {slide.title}
          </h2>
        </div>

        {/* Centered 2:1 editorial photo frame */}
        <div className="my-[34px] lg:my-[40px] w-full max-w-[374px] aspect-[2/1] overflow-hidden bg-[#c5baa9]">
          <div ref={slideImgRef} className="w-full h-full">
            <img
              src={slide.image}
              alt={slide.alt}
              className="img-cover"
            />
          </div>
        </div>

        {/* Slider Pagination Row */}
        <div className="flex items-center justify-center gap-[20px] lg:gap-[28.8px] mb-[44px] lg:mb-[58px]">
          <button
            type="button"
            aria-label="Previous pillar"
            onClick={() => goTo(active - 1)}
            className="text-[#2a231e] hover:opacity-60 transition-opacity cursor-pointer p-1"
          >
            <ChevronLeft className="w-[15px] h-[15px] stroke-[1.5]" />
          </button>

          <span className="label-ui text-[#2a231e] tabular-nums w-[16px]">
            {String(active + 1).padStart(2, "0")}
          </span>

          <div className="relative w-[130px] lg:w-[143px] h-[1px] bg-[#2a231e]/20 overflow-hidden">
            <div
              ref={progressRef}
              className="absolute inset-0 bg-[#2a231e] origin-left scale-x-0"
            />
          </div>

          <span className="label-ui text-[#2a231e] tabular-nums w-[16px]">
            {String(count).padStart(2, "0")}
          </span>

          <button
            type="button"
            aria-label="Next pillar"
            onClick={() => goTo(active + 1)}
            className="text-[#2a231e] hover:opacity-60 transition-opacity cursor-pointer p-1"
          >
            <ChevronRight className="w-[15px] h-[15px] stroke-[1.5]" />
          </button>
        </div>

        {/* Supporting copy + micro tagline */}
        <div className="flex flex-col items-center gap-[28px] lg:gap-[42px] max-w-[532px]">
          <p className="body-copy text-[#2a231e] text-center">{slide.description}</p>
          <p className="label-ui text-[#2a231e] text-center whitespace-pre-line">
            {slide.micro}
          </p>
        </div>
      </div>
    </section>
  );
}
