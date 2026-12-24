"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircleButton } from "@/components/CircleButton";
import { useAppContext } from "@/components/MotionProvider";
import { JOURNEY_STOPS } from "@/lib/site-data";

gsap.registerPlugin(ScrollTrigger);

export function ConceptHorizontalSection() {
  const { scrollToTarget } = useAppContext();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const aerialRef = useRef<HTMLElement>(null);
  const aerialImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop horizontal scroll track matching original loc-scroll-area
    mm.add("(min-width: 992px)", () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      // Staggered opposing horizontal drift on display title lines
      if (line1Ref.current) {
        gsap.fromTo(
          line1Ref.current,
          { xPercent: -4 },
          {
            xPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: () => `+=${getDistance()}`,
              scrub: 0.3,
            },
          }
        );
      }
      if (line2Ref.current) {
        gsap.fromTo(
          line2Ref.current,
          { xPercent: 10 },
          {
            xPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: () => `+=${getDistance()}`,
              scrub: 0.3,
            },
          }
        );
      }
      if (line3Ref.current) {
        gsap.fromTo(
          line3Ref.current,
          { xPercent: -8 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: () => `+=${getDistance()}`,
              scrub: 0.3,
            },
          }
        );
      }

      return () => {
        tween.kill();
      };
    });

    // Aerial section parallax
    const aerialCtx = gsap.context(() => {
      if (!aerialRef.current || !aerialImgRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        aerialImgRef.current,
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: aerialRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    }, aerialRef);

    return () => {
      mm.revert();
      aerialCtx.revert();
    };
  }, []);

  return (
    <div id="approach" className="relative z-20 bg-[#f1eae0] text-[#2a231e]">
      {/* Horizontal pinned showcase (desktop) / stacked clean flow (mobile) */}
      <div
        ref={wrapperRef}
        className="relative w-full overflow-x-clip bg-[#f1eae0]"
      >
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:w-[295vw] will-change-transform"
        >
          {/* S05 — Panel 1: The Approach intro */}
          <section
            data-section="S05"
            data-chrome="dark"
            className="w-full lg:w-[100vw] lg:h-[100svh] flex-shrink-0 flex flex-col justify-between items-center text-center px-[23px] lg:px-[120px] pt-[84px] pb-[72px] lg:py-[112px]"
          >
            <p className="label-ui text-[#2a231e]">The approach</p>

            <h2 className="font-display text-[36px] sm:text-[54px] lg:text-[82px] leading-[0.94] tracking-[-0.022em] text-[#2a231e] uppercase max-w-[980px] my-[44px] lg:my-0">
              CloudBrick Studio is a digital solutions agency in Vadodara, built
              around clear websites, custom software and lasting automation
            </h2>

            <div className="flex flex-col items-center gap-[28px] lg:gap-[36px]">
              <p className="body-copy text-[#5c5147] max-w-[290px] leading-[1.48]">
                We pair calm architectural thinking with disciplined engineering,
                replacing scattered spreadsheets and slow sites with reliable
                digital systems.
              </p>
              <img
                src="/images/cb-mark-dark.png"
                alt="CloudBrick Studio mark"
                className="w-[36px] h-[36px] lg:w-[44px] lg:h-[44px] object-contain opacity-85"
              />
            </div>
          </section>

          {/* S06 — Panel 2: Vadodara Studio split feature */}
          <section
            data-section="S06"
            data-chrome="dark"
            className="w-full lg:w-[100vw] lg:h-[100svh] flex-shrink-0 flex flex-col lg:grid lg:grid-cols-12 items-center gap-[36px] lg:gap-[24px] px-[23px] lg:px-[72px] py-[64px] lg:py-[60px] border-t lg:border-t-0 lg:border-l border-[#2a231e]/10"
          >
            <div className="w-full lg:col-span-5 flex flex-col items-start text-left lg:pl-[48px]">
              <p className="label-micro text-[#837463] mb-[18px]">Gujarat, India</p>
              <h3 className="font-display text-[60px] sm:text-[88px] lg:text-[118px] leading-[0.88] tracking-[-0.024em] text-[#2a231e] uppercase">
                <span ref={line1Ref} className="block">
                  Vadodara
                </span>
                <span ref={line2Ref} className="block">
                  Gujarat
                </span>
                <span ref={line3Ref} className="block text-[#837463]">
                  Studio
                </span>
              </h3>
            </div>

            <div className="w-full lg:col-span-4 aspect-[3/4] max-h-[76vh] overflow-hidden bg-[#d8cfc2]">
              <img
                src="/images/pillar-software.jpg"
                alt="Minimalist architectural studio workspace in warm sunlight"
                className="img-cover"
              />
            </div>

            <div className="w-full lg:col-span-3 flex flex-col items-start lg:items-start gap-[26px]">
              <div>
                <h4 className="font-display text-[28px] lg:text-[34px] leading-[0.98] uppercase text-[#2a231e] mb-[14px]">
                  Local roots, remote reach
                </h4>
                <p className="body-copy text-[#5c5147] leading-[1.48]">
                  Based in Vadodara and working with growing businesses across
                  India and beyond, we focus every build on real bottlenecks —
                  slow sites, manual follow-ups, disconnected CRMs and brittle
                  spreadsheets.
                </p>
              </div>
              <CircleButton
                label="Explore our services"
                tone="dark"
                size="md"
                onClick={() => scrollToTarget("#services")}
              />
            </div>
          </section>

          {/* S07 — Panel 3: Process Journey Curve */}
          <section
            data-section="S07"
            data-chrome="dark"
            className="w-full lg:w-[95vw] lg:h-[100svh] flex-shrink-0 flex flex-col justify-between px-[23px] lg:px-[88px] py-[72px] lg:py-[96px] border-t lg:border-t-0 lg:border-l border-[#2a231e]/10"
          >
            <div className="flex flex-col items-center text-center pt-[24px] lg:pt-[52px]">
              <h2 className="font-display text-[52px] sm:text-[78px] lg:text-[118px] leading-[0.88] tracking-[-0.024em] text-[#2a231e] uppercase">
                The stack you wanted
              </h2>
              <span className="font-script text-[64px] lg:text-[108px] leading-[0.75] text-[#837463] -my-[10px] lg:-my-[18px] -rotate-[4deg]">
                built
              </span>
              <h3 className="font-display text-[52px] sm:text-[78px] lg:text-[118px] leading-[0.88] tracking-[-0.024em] text-[#2a231e] uppercase">
                To last
              </h3>
            </div>

            {/* Minimal SVG horizontal curve with 5 delivery stages */}
            <div className="relative w-full max-w-[1060px] mx-auto mt-[54px] lg:mt-[32px]">
              <svg
                viewBox="0 0 1000 120"
                fill="none"
                aria-hidden="true"
                className="w-full h-auto hidden sm:block mb-[12px]"
              >
                <path
                  d="M 30 92 C 180 92, 220 26, 360 32 C 490 38, 520 82, 650 62 C 770 42, 830 22, 970 50"
                  stroke="#2a231e"
                  strokeWidth="1.5"
                />
                {[
                  { cx: 60, cy: 91 },
                  { cx: 280, cy: 36 },
                  { cx: 500, cy: 61 },
                  { cx: 720, cy: 48 },
                  { cx: 940, cy: 44 },
                ].map((pt, i) => (
                  <circle key={i} cx={pt.cx} cy={pt.cy} r="4.5" fill="#2a231e" />
                ))}
              </svg>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-[18px] text-center">
                {JOURNEY_STOPS.map((stop) => (
                  <div
                    key={stop.label}
                    className="flex flex-col items-center gap-[4px] border-t sm:border-t-0 border-[#2a231e]/15 pt-[12px] sm:pt-0"
                  >
                    <span className="label-ui text-[#2a231e]">{stop.label}</span>
                    <span className="text-[11px] text-[#5c5147] uppercase tracking-[0.04em]">
                      {stop.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* S08 — Full-width Location Panorama Band */}
      <section
        ref={aerialRef}
        data-section="S08"
        data-chrome="light"
        className="relative w-full overflow-hidden bg-[#241e1a]"
      >
        <div className="relative h-[460px] lg:h-[940px] w-full overflow-hidden">
          <img
            ref={aerialImgRef}
            src="/images/cap-integrations.jpg"
            alt="Minimalist architectural studio courtyard in warm twilight"
            className="img-cover will-change-transform"
          />
          {/* Top cream fade blending seamlessly out of the horizontal concept section */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-[#f1eae0] via-[#f1eae0]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-[#241e1a]/90 to-transparent"
          />

          {/* Bottom-right architectural label stack */}
          <div className="absolute right-[23px] lg:right-[68px] bottom-0 bg-[#241e1a] text-[#f4f0e8] border-l border-[#f4f0e8]/30 pl-[18px] pr-[24px] pt-[18px] pb-[28px] max-w-[260px]">
            <p className="label-ui uppercase mb-[14px]">
              Vadodara, Gujarat
            </p>
            <p className="body-copy text-[#f4f0e8]/75 mb-[8px]">
              Digital Solutions
            </p>
            <p className="text-[11px] text-[#f4f0e8]/60 uppercase tracking-[0.06em]">
              India
            </p>
          </div>
        </div>

        {/* Espresso bottom accent bar matching original */}
        <div className="bg-[#241e1a] h-[54px] lg:h-[78px] px-[23px] lg:px-[43px] flex items-center justify-center">
          <p className="label-micro text-[#f4f0e8]/65">
            Scroll to explore services
          </p>
        </div>
      </section>
    </div>
  );
}
