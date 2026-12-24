"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !imgRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        imgRef.current,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 10,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        sectionRef.current.querySelectorAll("[data-quote-reveal]"),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section="S04"
      data-chrome="light"
      className="relative z-20 w-full min-h-[480px] lg:min-h-[1080px] bg-[#241e1a] overflow-hidden flex items-end"
    >
      {/* Full-bleed parallax architectural courtyard */}
      <img
        ref={imgRef}
        src="/images/quote-studio.jpg"
        alt="Sunlit travertine architectural studio courtyard with olive trees"
        className="img-cover absolute inset-0 will-change-transform"
        style={{ objectPosition: "50% 45%" }}
      />

      {/* Bottom warm dark scrim so quote typography reads effortlessly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1f1915]/80 via-[#1f1915]/20 to-transparent"
      />

      {/* Bottom-right quote block matching exact measured placement */}
      <div className="relative z-10 w-full px-[23px] lg:px-[43px] pb-[44px] lg:pb-[74px] pt-[120px]">
        <div className="lg:grid lg:grid-cols-10 lg:gap-[14.4px]">
          <div className="lg:col-start-6 lg:col-span-4 flex flex-col items-start text-[#f4f0e8]">
            <Quote
              data-quote-reveal
              aria-hidden="true"
              className="w-[34px] h-[34px] lg:w-[42px] lg:h-[42px] text-[#f4f0e8] mb-[18px] lg:mb-[24px] stroke-[1.2] rotate-180"
            />
            <blockquote
              data-quote-reveal
              className="font-display text-[26px] lg:text-[36px] leading-[1.06] tracking-[-0.01em] uppercase mb-[28px] lg:mb-[42px] max-w-[528px]"
            >
              Instead of stitching together fragile tools, we build connected
              software — turning daily workflows into systems your team can rely on
            </blockquote>
            <div data-quote-reveal className="flex flex-col gap-[2px]">
              <p className="label-ui text-[#f4f0e8]">Engineering Team</p>
              <p className="body-copy text-[#f4f0e8]/80 tracking-[0.04em] uppercase text-[10px]">
                CloudBrick Studio
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
