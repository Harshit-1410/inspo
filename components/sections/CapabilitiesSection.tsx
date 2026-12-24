"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CAPABILITIES, CRAFT_SLIDES } from "@/lib/site-data";
import { CircleButton } from "@/components/CircleButton";
import { useAppContext } from "@/components/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

export function CapabilitiesSection() {
  const { openContact, scrollToTarget } = useAppContext();
  const [activeTab, setActiveTab] = useState(0);
  const [craftIdx, setCraftIdx] = useState(0);
  const bgAreaRef = useRef<HTMLDivElement>(null);
  const craftLeftRef = useRef<HTMLDivElement>(null);
  const craftRightRef = useRef<HTMLDivElement>(null);

  const currentCap = CAPABILITIES[activeTab];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Subtle opposing vertical parallax on craft split columns
      if (craftLeftRef.current) {
        gsap.fromTo(
          craftLeftRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: craftLeftRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      if (craftRightRef.current) {
        gsap.fromTo(
          craftRightRef.current,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: craftRightRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      data-section="S11"
      className="relative z-20 bg-[#241e1a]"
    >
      {/* Top interactive 5-tab dusk capabilities showcase */}
      <div
        ref={bgAreaRef}
        data-chrome="light"
        className="relative w-full min-h-[760px] lg:min-h-[900px] overflow-hidden flex flex-col justify-between"
      >
        {/* Crossfading background photos */}
        {CAPABILITIES.map((cap, i) => (
          <img
            key={cap.id}
            src={cap.image}
            alt={cap.alt}
            aria-hidden={i !== activeTab}
            className={`img-cover absolute inset-0 transition-opacity duration-700 ${
              i === activeTab ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a1511]/60 via-[#1a1511]/20 to-[#1a1511]/82"
        />

        {/* Upper-right tab list */}
        <div className="relative z-10 w-full px-[23px] lg:px-[43px] pt-[84px] lg:pt-[136px]">
          <div className="lg:grid lg:grid-cols-10 lg:gap-[14.4px]">
            <div
              role="tablist"
              aria-label="Agency capabilities"
              className="lg:col-start-8 lg:col-span-3 flex flex-col border-l border-[#f4f0e8]/25 pl-[18px] relative"
            >
              {/* Moving highlight indicator */}
              <div
                aria-hidden="true"
                className="absolute left-[-1px] w-[2px] bg-[#f4f0e8] transition-all duration-500"
                style={{
                  top: `${activeTab * 42}px`,
                  height: "42px",
                }}
              />
              {CAPABILITIES.map((cap, i) => {
                const isActive = i === activeTab;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(i)}
                    className={`h-[42px] text-left font-display text-[26px] lg:text-[34px] leading-none uppercase tracking-[-0.01em] text-[#f4f0e8] cursor-pointer transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-40 hover:opacity-80"
                    }`}
                  >
                    {cap.tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom description + Book a call circle CTA */}
        <div className="relative z-10 w-full px-[23px] lg:px-[43px] pb-[48px] lg:pb-[64px] pt-[120px]">
          <div className="lg:grid lg:grid-cols-10 lg:gap-[14.4px] items-end">
            <div className="lg:col-start-2 lg:col-span-4 text-[#f4f0e8]">
              <h3 className="label-ui text-[#f4f0e8] mb-[14px]">
                {currentCap.tab}
              </h3>
              <h4 className="font-display text-[26px] lg:text-[36px] leading-[1.06] tracking-[-0.01em] uppercase max-w-[532px]">
                {currentCap.heading}
              </h4>
            </div>

            <div className="lg:col-start-8 lg:col-span-2 flex justify-start lg:justify-center mt-[32px] lg:mt-0">
              <CircleButton
                label="Book a call now"
                tone="light"
                size="lg"
                onClick={() => openContact(currentCap.tab)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cream arch dome: "THE TOOLS TO Scale up" + Craft split + 2-slide gallery */}
      <div
        data-chrome="dark"
        className="relative bg-[#f1eae0] text-[#2a231e] arch-top pt-[110px] lg:pt-[220px] pb-[88px] lg:pb-[128px] -mt-[1px]"
      >
        {/* Center display headline */}
        <div className="flex flex-col items-center text-center px-[23px] mb-[72px] lg:mb-[128px]">
          <h2 className="font-display text-[76px] sm:text-[120px] lg:text-[172.8px] leading-[0.87] tracking-[-0.024em] uppercase text-[#2a231e]">
            The
            <br />
            Tools
            <br />
            To
          </h2>
          <span className="font-script text-[74px] sm:text-[118px] lg:text-[172px] leading-[0.72] text-[#2a231e] -mt-[12px] lg:-mt-[24px] -rotate-[4deg]">
            Scale up
          </span>
        </div>

        {/* Asymmetric editorial split columns matching S11 desktop-22/23 */}
        <div className="px-[23px] lg:px-[43px] grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[14.4px] items-start">
          {/* Left dark espresso framed portrait block */}
          <div ref={craftLeftRef} className="flex flex-col items-start lg:pr-[48px]">
            <div className="w-full max-w-[576px] bg-[#241e1a] py-[68px] lg:py-[112px] px-[44px] lg:px-[122px]">
              <div className="w-full aspect-[3/4] overflow-hidden bg-[#3a312a]">
                <img
                  src="/images/pillar-crm.jpg"
                  alt="Warm minimalist studio meeting room with walnut conference table"
                  className="img-cover"
                />
              </div>
            </div>
            <p className="label-ui text-[#2a231e] mt-[24px] lg:ml-[240px] max-w-[240px] leading-[1.55]">
              Core engagements cover:
              <br />• Website development
              <br />• Custom software
              <br />• CRM &amp; automation
            </p>
          </div>

          {/* Right detail stack + terrace photo + circle button */}
          <div ref={craftRightRef} className="flex flex-col items-start gap-[36px] lg:pl-[24px]">
            <div className="w-full max-w-[576px] lg:ml-auto aspect-[4/3] overflow-hidden bg-[#d8cfc2]">
              <img
                src="/images/pillar-web.jpg"
                alt="Minimalist studio desk displaying clean architectural wireframe"
                className="img-cover"
              />
            </div>

            <div className="max-w-[532px] pt-[12px]">
              <h4 className="font-display text-[28px] lg:text-[36px] leading-[1.02] tracking-[-0.01em] uppercase text-[#2a231e] mb-[22px]">
                Every system is structured to feel calm, dependable and simple
                for your team to run
              </h4>
              <p className="body-copy text-[#5c5147] max-w-[270px] lg:ml-[240px]">
                Clean TypeScript and React frontends. Reliable backend APIs and
                databases. CRM pipeline architecture. Automated notifications and
                integrations. Clear handover documentation.
              </p>
            </div>

            <div className="lg:ml-[180px] pt-[8px]">
              <CircleButton
                label="Start a project"
                tone="dark"
                size="lg"
                onClick={() => scrollToTarget("#contact")}
              />
            </div>
          </div>
        </div>

        {/* Wide 2-slide craft gallery */}
        <div className="mt-[96px] lg:mt-[148px] px-[23px] lg:px-[43px]">
          <div className="lg:ml-[274px] max-w-[1123px]">
            <div className="w-full aspect-[16/10] overflow-hidden bg-[#d8cfc2]">
              <img
                src={CRAFT_SLIDES[craftIdx].image}
                alt={CRAFT_SLIDES[craftIdx].alt}
                className="img-cover transition-opacity duration-500"
              />
            </div>

            <div className="flex items-center gap-[20px] mt-[22px]">
              <button
                type="button"
                aria-label="Previous gallery image"
                onClick={() =>
                  setCraftIdx((craftIdx - 1 + CRAFT_SLIDES.length) % CRAFT_SLIDES.length)
                }
                className="text-[#2a231e] hover:opacity-60 transition-opacity cursor-pointer p-1"
              >
                <ChevronLeft className="w-[15px] h-[15px] stroke-[1.5]" />
              </button>
              <span className="label-ui tabular-nums">
                {String(craftIdx + 1).padStart(2, "0")}
              </span>
              <div className="relative w-[120px] h-[1px] bg-[#2a231e]/20">
                <div
                  className="absolute inset-y-0 left-0 bg-[#2a231e] transition-all duration-500"
                  style={{
                    width: `${((craftIdx + 1) / CRAFT_SLIDES.length) * 100}%`,
                  }}
                />
              </div>
              <span className="label-ui tabular-nums">
                {String(CRAFT_SLIDES.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next gallery image"
                onClick={() => setCraftIdx((craftIdx + 1) % CRAFT_SLIDES.length)}
                className="text-[#2a231e] hover:opacity-60 transition-opacity cursor-pointer p-1"
              >
                <ChevronRight className="w-[15px] h-[15px] stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
