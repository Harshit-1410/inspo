"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircleButton } from "@/components/CircleButton";
import { useAppContext } from "@/components/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

export function EngineeringSection() {
  const { openContact } = useAppContext();
  const wrapperRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!wrapperRef.current || !frameRef.current || !imgRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Subtle architectural frame zoom-in mimicking original arch-w reveal
      gsap.fromTo(
        frameRef.current,
        { scale: 0.86 },
        {
          scale: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 85%",
            end: "top 15%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { yPercent: -8, scale: 1.16 },
        {
          yPercent: 10,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="engineering"
      ref={wrapperRef}
      data-section="S12"
      data-chrome="light"
      className="relative z-20 bg-[#f1eae0] overflow-x-clip py-[24px] lg:py-[54px]"
    >
      <div
        ref={frameRef}
        className="relative mx-auto w-full lg:w-[calc(100%-86px)] min-h-[760px] lg:min-h-[1184px] overflow-hidden bg-[#241e1a] flex flex-col justify-between will-change-transform"
      >
        <img
          ref={imgRef}
          src="/images/cap-websites.jpg"
          alt="Minimalist glowing limestone and walnut architectural studio at dusk"
          className="img-cover absolute inset-0 will-change-transform"
          style={{ objectPosition: "50% 45%" }}
        />

        {/* Editorial sky & lower scrims for effortless white headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a1511]/72 via-[#1a1511]/18 to-[#1a1511]/86"
        />

        {/* Massive centered uppercase heading */}
        <div className="relative z-10 pt-[64px] lg:pt-[96px] px-[23px] text-center">
          <h2 className="font-display text-[68px] sm:text-[118px] lg:text-[184px] leading-[0.86] tracking-[-0.024em] text-[#f4f0e8] uppercase">
            Engineering
          </h2>
        </div>

        {/* S13 Bottom statement + attribution + Circle CTA */}
        <div
          data-section="S13"
          className="relative z-10 px-[23px] lg:px-[72px] pb-[48px] lg:pb-[84px] pt-[180px]"
        >
          <div className="lg:grid lg:grid-cols-10 lg:gap-[14.4px] items-end">
            <div className="lg:col-start-2 lg:col-span-4 text-[#f4f0e8]">
              <h3 className="font-display text-[26px] lg:text-[36px] leading-[1.05] tracking-[-0.01em] uppercase max-w-[400px] mb-[24px]">
                The engineering at CloudBrick Studio balances clean visual
                restraint with reliable backend systems
              </h3>
              <div className="flex flex-col gap-[2px]">
                <p className="label-ui text-[#f4f0e8]">Built in Vadodara</p>
                <p className="text-[10px] tracking-[0.05em] uppercase text-[#f4f0e8]/75">
                  Gujarat, India
                </p>
              </div>
            </div>

            <div className="lg:col-start-8 lg:col-span-2 flex justify-start lg:justify-end mt-[32px] lg:mt-0">
              <CircleButton
                label="Book a call now"
                tone="light"
                size="md"
                onClick={() => openContact("Engineering & Architecture")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
