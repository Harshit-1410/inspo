"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, ArrowUp } from "lucide-react";
import { SITE, STUDIO_FACTS } from "@/lib/site-data";
import { CircleButton } from "@/components/CircleButton";
import { useAppContext } from "@/components/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

export function FactsAndFooterSection() {
  const { openContact, scrollToTarget } = useAppContext();
  const ctaRef = useRef<HTMLElement>(null);
  const ctaImgRef = useRef<HTMLImageElement>(null);
  const footerWrapRef = useRef<HTMLElement>(null);
  const footerInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (ctaRef.current && ctaImgRef.current) {
        gsap.fromTo(
          ctaImgRef.current,
          { yPercent: -8, scale: 1.14 },
          {
            yPercent: 10,
            scale: 1.14,
            ease: "none",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      if (footerWrapRef.current && footerInnerRef.current) {
        gsap.fromTo(
          footerInnerRef.current,
          { opacity: 0.35, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerWrapRef.current,
              start: "top 90%",
              end: "center center",
              scrub: 0.5,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* S14 — Studio Facts / Process Stack */}
      <section
        data-section="S14"
        data-chrome="dark"
        className="relative z-20 bg-[#f1eae0] text-[#2a231e] px-[23px] lg:px-[43px] pt-[84px] lg:pt-[110px] pb-[96px] lg:pb-[140px]"
      >
        <div className="flex flex-col items-center text-center">
          <p className="label-ui text-[#2a231e] max-w-[230px] mb-[24px]">
            Digital systems built to run
            <br />
            year after year
          </p>

          <div aria-hidden="true" className="w-[1px] h-[120px] lg:h-[172px] bg-[#2a231e]/25 mb-[64px] lg:mb-[88px]" />

          <div className="flex flex-col items-center w-full max-w-[680px]">
            {STUDIO_FACTS.map((fact, idx) => (
              <div
                key={fact.heading}
                className="flex flex-col items-center text-center py-[32px] lg:py-[40px] w-full"
              >
                <div className="relative inline-flex items-start justify-center">
                  <h4 className="font-display text-[50px] sm:text-[68px] lg:text-[86.4px] leading-[0.92] tracking-[-0.024em] uppercase text-[#2a231e]">
                    {fact.heading}
                  </h4>
                  <Plus
                    aria-hidden="true"
                    className="w-[14px] h-[14px] text-[#837463] ml-[6px] mt-[8px] stroke-[1.5]"
                  />
                </div>

                {fact.value && (
                  <p className="body-copy text-[#2a231e] mt-[14px]">
                    {fact.value.includes("@") ? (
                      <a
                        href={`mailto:${fact.value}`}
                        className="underline underline-offset-4 hover:text-[#837463] transition-colors"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </p>
                )}

                {fact.detail && (
                  <p className="body-copy text-[#5c5147] mt-[12px] max-w-[520px] leading-[1.5]">
                    {fact.detail}
                  </p>
                )}

                {idx < STUDIO_FACTS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="w-[42px] h-[1px] bg-[#2a231e]/25 mt-[42px] lg:mt-[54px]"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S15 — Horizon Full-Bleed CTA */}
      <section
        ref={ctaRef}
        data-section="S15"
        data-chrome="light"
        className="relative z-20 bg-[#241e1a] text-[#f4f0e8] overflow-hidden min-h-[760px] lg:min-h-[1240px] flex flex-col justify-between items-center text-center"
      >
        <img
          ref={ctaImgRef}
          src="/images/quote-studio.jpg"
          alt="Calm sunlit minimalist studio terrace overlooking warm horizon"
          className="img-cover absolute inset-0 will-change-transform"
          style={{ objectPosition: "50% 50%" }}
          onError={(e) => {
            e.currentTarget.src = "/images/quote-studio.jpg";
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#241e1a]/62 via-[#241e1a]/25 to-[#241e1a]/75"
        />

        <div className="relative z-10 px-[23px] pt-[52px] lg:pt-[72px] max-w-[560px]">
          <p className="label-ui text-[#f4f0e8] leading-[1.5]">
            A short conversation is enough to map out what to build first —
            whether it is a new website, custom software, or automating your CRM.
          </p>
        </div>

        <div className="relative z-10 px-[23px] py-[64px] flex flex-col items-center">
          <h2 className="font-display text-[76px] sm:text-[128px] lg:text-[172.8px] leading-[0.87] tracking-[-0.024em] uppercase text-[#f4f0e8]">
            Built to
            <br />
            Scale
          </h2>
          <h3 className="font-display text-[17px] lg:text-[22.5px] leading-[1.2] tracking-[0.55em] lg:tracking-[0.75em] uppercase text-[#f4f0e8] mt-[16px] pl-[0.55em]">
            From First Brief to Launch
          </h3>

          <div className="mt-[64px] lg:mt-[92px]">
            <CircleButton
              label="Start a project"
              tone="light"
              size="lg"
              onClick={() => openContact("New Project")}
            />
          </div>
        </div>

        <div className="relative z-10 h-[36px]" aria-hidden="true" />
      </section>

      {/* Espresso Footer Band */}
      <footer
        id="contact"
        ref={footerWrapRef}
        data-chrome="light"
        className="relative z-20 bg-[#241e1a] text-[#f4f0e8] min-h-[680px] lg:min-h-[820px] px-[23px] lg:px-[43px] pt-[96px] lg:pt-[140px] pb-[44px] flex flex-col justify-between"
      >
        <div
          ref={footerInnerRef}
          className="flex-1 flex flex-col items-center justify-center text-center will-change-transform"
        >
          <img
            src="/images/cb-mark-light.png"
            alt="CloudBrick Studio monogram"
            className="w-[48px] h-[48px] lg:w-[58px] lg:h-[58px] object-contain mb-[34px] lg:mb-[44px]"
          />

          <a
            href={`mailto:${SITE.email}`}
            className="font-display text-[clamp(22px,6.1vw,38px)] sm:text-[56px] lg:text-[92px] leading-[1.0] tracking-[-0.02em] text-[#f4f0e8] hover:text-[#d8cfc2] transition-colors whitespace-nowrap"
          >
            {SITE.email}
          </a>

          <div className="mt-[32px] lg:mt-[40px] flex flex-col items-center gap-[6px]">
            <h3 className="label-ui text-[#f4f0e8]/90">{SITE.name}</h3>
            <p className="label-ui font-normal text-[#f4f0e8]/70">
              {SITE.locationLabel}
            </p>
          </div>
        </div>

        {/* Bottom metadata bar matching measured desktop-34 */}
        <div className="pt-[64px] border-t border-[#f4f0e8]/12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-[24px] lg:pl-[136px]">
          <div className="flex flex-col gap-[6px]">
            <p className="label-ui text-[#f4f0e8]">
              {SITE.name}.
            </p>
            <p className="label-ui font-normal text-[#f4f0e8]/70">
              ©{SITE.year} All rights reserved
            </p>
            <div className="flex items-center gap-[12px] text-[10px] uppercase tracking-[0.05em] text-[#f4f0e8]/60 pt-[2px]">
              <button
                type="button"
                onClick={() => openContact("General Inquiry")}
                className="hover:text-[#f4f0e8] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">,</span>
              <button
                type="button"
                onClick={() => openContact("General Inquiry")}
                className="hover:text-[#f4f0e8] transition-colors cursor-pointer"
              >
                Terms of Use
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-[8px]">
            <button
              type="button"
              onClick={() => scrollToTarget("#hero")}
              className="inline-flex items-center gap-[8px] label-ui text-[#f4f0e8]/80 hover:text-[#f4f0e8] transition-colors cursor-pointer"
            >
              <span>To top</span>
              <ArrowUp className="w-[14px] h-[14px] stroke-[1.4]" />
            </button>
            <p className="label-ui font-normal text-[#f4f0e8]/65">
              Built in {SITE.city}, {SITE.region}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
