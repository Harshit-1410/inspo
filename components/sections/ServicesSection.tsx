"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { useAppContext } from "@/components/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const { openContact } = useAppContext();
  const [active, setActive] = useState(0);
  const imgRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const count = SERVICES.length;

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
        onComplete: () => setActive((prev) => (prev + 1) % count),
      }
    );
    return () => {
      tween.kill();
    };
  }, [active, count]);

  useEffect(() => {
    const el = imgRef.current;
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

  const service = SERVICES[active];

  return (
    <div id="services" className="relative z-20 bg-[#d8cfc2] text-[#2a231e]">
      {/* S09 — 3 Core Services Slider */}
      <section
        data-section="S09"
        data-chrome="dark"
        className="relative min-h-[760px] lg:min-h-[900px] px-[23px] lg:px-[180px] py-[60px] lg:py-[54px] flex flex-col justify-between"
      >
        <div className="flex-1 flex flex-col justify-center">
          {/* Mobile + Desktop editorial layout matching S09 measured spec */}
          <div className="flex flex-col lg:grid lg:grid-cols-8 lg:gap-[14.4px] items-center">
            {/* Center portrait frame (first on mobile) */}
            <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center mb-[18px] lg:mb-0">
              <div className="w-[255px] lg:w-[396px] aspect-[3/4] overflow-hidden bg-[#c5baa9]">
                <div ref={imgRef} className="w-full h-full">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="img-cover"
                  />
                </div>
              </div>
            </div>

            {/* Big condensed display title: directly under portrait on mobile, spanning full width below grid on desktop */}
            <div className="order-2 lg:order-4 lg:col-span-8 text-center mt-[8px] lg:-mt-[18px] relative z-10 pointer-events-none select-none w-full">
              <h3 className="font-display text-[54px] sm:text-[88px] lg:text-[122.4px] leading-[0.88] tracking-[-0.024em] uppercase text-[#2a231e]">
                {service.title}
              </h3>
            </div>

            {/* Left metadata specs */}
            <div className="order-3 lg:order-1 lg:col-span-2 flex flex-row lg:flex-col justify-center lg:justify-start gap-[28px] lg:gap-[28.8px] text-center lg:text-left mt-[24px] lg:mt-0">
              <div>
                <h4 className="label-ui font-normal text-[#5c5147] mb-[4px]">
                  {service.focusLabel}
                </h4>
                <h5 className="font-display text-[28px] lg:text-[36px] leading-none uppercase text-[#2a231e]">
                  {service.focusValue}
                </h5>
              </div>
              <div>
                <h4 className="label-ui font-normal text-[#5c5147] mb-[4px]">
                  {service.builtLabel}
                </h4>
                <h5 className="font-display text-[28px] lg:text-[36px] leading-none uppercase text-[#2a231e]">
                  {service.builtValue}
                </h5>
              </div>
            </div>

            {/* Right description + pill CTA */}
            <div className="order-4 lg:order-3 lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left gap-[22px] mt-[22px] lg:mt-0">
              <p className="body-copy text-[#2a231e] max-w-[260px]">
                {service.description}
              </p>
              <button
                type="button"
                onClick={() => openContact(service.title)}
                className="pill-btn border-[#2a231e] text-[#2a231e] label-ui cursor-pointer"
              >
                {service.cta}
              </button>
            </div>
          </div>
        </div>

        {/* Pagination bar */}
        <div className="flex items-center justify-center gap-[20px] lg:gap-[28.8px] pt-[34px] lg:pt-[24px]">
          <button
            type="button"
            aria-label="Previous service"
            onClick={() => setActive((active - 1 + count) % count)}
            className="text-[#2a231e] hover:opacity-60 transition-opacity cursor-pointer p-1"
          >
            <ChevronLeft className="w-[15px] h-[15px] stroke-[1.5]" />
          </button>

          <span className="label-ui tabular-nums w-[16px]">
            {String(active + 1).padStart(2, "0")}
          </span>

          <div className="relative w-[130px] lg:w-[143px] h-[1px] bg-[#2a231e]/20 overflow-hidden">
            <div
              ref={progressRef}
              className="absolute inset-0 bg-[#2a231e] origin-left scale-x-0"
            />
          </div>

          <span className="label-ui tabular-nums w-[16px]">
            {String(count).padStart(2, "0")}
          </span>

          <button
            type="button"
            aria-label="Next service"
            onClick={() => setActive((active + 1) % count)}
            className="text-[#2a231e] hover:opacity-60 transition-opacity cursor-pointer p-1"
          >
            <ChevronRight className="w-[15px] h-[15px] stroke-[1.5]" />
          </button>
        </div>
      </section>

      {/* S10 — Transition editorial statement */}
      <section
        data-section="S10"
        data-chrome="dark"
        className="relative px-[23px] lg:px-[120px] py-[96px] lg:py-[156px] flex flex-col items-center text-center gap-[36px] lg:gap-[52px]"
      >
        <div aria-hidden="true" className="w-[1px] h-[110px] lg:h-[170px] bg-[#2a231e]/28" />

        <p className="label-ui text-[#2a231e] max-w-[230px]">
          Digital systems built to run
          <br />
          year after year
        </p>

        <h3 className="font-display text-[36px] sm:text-[54px] lg:text-[82px] leading-[0.94] tracking-[-0.022em] text-[#2a231e] uppercase max-w-[980px]">
          From focused company websites to custom CRMs and workflow automation,
          every build is structured for speed, clarity and long-term maintenance.
        </h3>

        <img
          src="/images/cb-mark-dark.png"
          alt="CloudBrick Studio mark"
          className="w-[36px] h-[36px] lg:w-[44px] lg:h-[44px] object-contain opacity-85 mt-[12px]"
        />
      </section>
    </div>
  );
}
