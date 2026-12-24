"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowDown, ArrowUp, Mail, Check } from "lucide-react";
import { useAppContext } from "./MotionProvider";
import { SITE } from "@/lib/site-data";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Approach", href: "#approach" },
  { label: "Services", href: "#services" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Engineering", href: "#engineering" },
  { label: "Contact", href: "#contact" },
];

export function Chrome() {
  const {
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
  } = useAppContext();

  const isLightText = chromeTheme === "light" || isMenuOpen;
  const textColor = isLightText ? "text-[#f4f0e8]" : "text-[#2a231e]";
  const lineColor = isLightText ? "bg-[#f4f0e8]/25" : "bg-[#2a231e]/20";
  const fillColor = isLightText ? "bg-[#f4f0e8]" : "bg-[#2a231e]";
  const logoSrc = isLightText ? "/images/cb-logo-light.png" : "/images/cb-logo-dark.png";

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isContactOpen) {
      setSubmitted(false);
      setFormState((prev) => ({
        ...prev,
        service: presetService || prev.service || "Website Development",
      }));
    }
  }, [isContactOpen, presetService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const progressText = String(scrollProgress).padStart(2, "0");

  return (
    <>
      {/* Top-left fixed circular CloudBrick Studio seal */}
      <button
        type="button"
        aria-label="CloudBrick Studio — back to top"
        onClick={() => scrollToTarget("#hero")}
        className="fixed top-[18px] left-[18px] lg:top-[22px] lg:left-[26px] z-50 w-[86px] h-[86px] lg:w-[138px] lg:h-[138px] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#837463] rounded-full transition-opacity duration-500"
      >
        <img
          src={logoSrc}
          alt="CloudBrick Studio circular seal"
          className="w-full h-full object-contain logo-spin select-none pointer-events-none transition-opacity duration-300"
        />
      </button>

      {/* Top-right fixed navigation (desktop) */}
      <nav
        aria-label="Primary navigation"
        className={`hidden lg:flex fixed top-[39px] right-[43px] z-50 flex-col items-end gap-[14px] transition-colors duration-500 ${textColor}`}
      >
        <button
          type="button"
          onClick={() => scrollToTarget("#services")}
          className="font-display text-[25.2px] leading-[25.2px] uppercase text-right tracking-[-0.01em] border-b border-current pb-[4px] cursor-pointer hover:opacity-75 transition-opacity"
        >
          <span className="block">Start a</span>
          <span className="block">Project</span>
        </button>

        <div className="flex flex-col items-end gap-[5px] mt-[2px]">
          <button
            type="button"
            onClick={() => openContact()}
            className="roll-link label-micro cursor-pointer"
          >
            <span className="roll-inner">
              <span className="roll-text">Book a call</span>
              <span className="roll-text-clone" aria-hidden="true">
                Book a call
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget("#contact")}
            className="roll-link label-micro cursor-pointer"
          >
            <span className="roll-inner">
              <span className="roll-text">Contact</span>
              <span className="roll-text-clone" aria-hidden="true">
                Contact
              </span>
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Trigger */}
      <div className="flex lg:hidden fixed top-[28px] right-[23px] z-50">
        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen(!isMenuOpen)}
          className={`flex items-center gap-[8px] label-micro cursor-pointer transition-colors duration-300 ${textColor}`}
        >
          <span>{isMenuOpen ? "Close" : "Menu"}</span>
          <span className="relative flex flex-col justify-center items-center w-[20px] h-[16px]">
            <span
              className={`block w-full h-[1.5px] bg-current transition-transform duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-[0.75px]" : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`block w-full h-[1.5px] bg-current transition-transform duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-[0.75px]" : "translate-y-[3px]"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Left vertical progress rail (desktop only) */}
      <div
        aria-hidden="true"
        className={`hidden lg:flex fixed left-[103px] top-[256px] -translate-x-1/2 z-40 flex-col items-center pointer-events-none transition-colors duration-500 ${textColor}`}
      >
        <div className={`relative w-[1px] h-[259px] ${lineColor}`}>
          <div
            className={`absolute top-0 left-0 w-full transition-all duration-150 ${fillColor}`}
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
        <div className="label-ui mt-[10px] tabular-nums">{progressText}</div>
      </div>

      {/* Left bottom Scroll / To Top cue (desktop only) */}
      <button
        type="button"
        onClick={() => scrollToTarget(isFooterVisible ? "#hero" : "#pillars")}
        aria-label={isFooterVisible ? "Scroll back to top" : "Scroll down"}
        className={`hidden lg:flex fixed left-[103px] bottom-[44px] -translate-x-1/2 z-40 flex-col items-center gap-[14px] cursor-pointer transition-all duration-500 ${textColor}`}
      >
        <span className="label-micro writing-vertical tracking-[0.28em]">
          {isFooterVisible ? "To top" : "Scroll"}
        </span>
        {isFooterVisible ? (
          <ArrowUp className="w-[14px] h-[14px] stroke-[1.25]" />
        ) : (
          <ArrowDown className="w-[14px] h-[14px] stroke-[1.25]" />
        )}
      </button>

      {/* Mobile Full-screen Navigation Overlay */}
      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 bg-[#241e1a] text-[#f4f0e8] flex flex-col justify-between px-[23px] pt-[130px] pb-[44px]"
        >
          <nav className="flex flex-col gap-[16px]">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => scrollToTarget(item.href)}
                className="font-display text-[52px] leading-[50px] text-left uppercase tracking-[-0.02em] hover:opacity-70 transition-opacity cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="border-t border-[#f4f0e8]/20 pt-[22px] flex flex-col gap-[12px]">
            <button
              type="button"
              onClick={() => openContact()}
              className="pill-btn border-[#f4f0e8]/60 text-[#f4f0e8] hover:bg-[#f4f0e8] hover:text-[#241e1a] label-ui w-fit cursor-pointer"
            >
              Book a call
            </button>
            <a
              href={`mailto:${SITE.email}`}
              className="label-ui text-[#f4f0e8]/80 hover:text-[#f4f0e8] underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>
            <p className="body-copy text-[#f4f0e8]/60">{SITE.locationLabel}</p>
          </div>
        </div>
      )}

      {/* Contact / Book a Call Modal */}
      {isContactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 lg:p-8"
        >
          <div
            className="absolute inset-0 bg-[#241e1a]/75 backdrop-blur-sm"
            onClick={closeContact}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-[560px] bg-[#f1eae0] text-[#2a231e] rounded-[6px] p-[28px] lg:p-[44px] shadow-2xl border border-[#2a231e]/12">
            <button
              type="button"
              onClick={closeContact}
              aria-label="Close inquiry modal"
              className="absolute top-[20px] right-[20px] w-[36px] h-[36px] rounded-full border border-[#2a231e]/20 flex items-center justify-center hover:bg-[#2a231e] hover:text-[#f4f0e8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="label-micro text-[#837463] mb-[10px]">CloudBrick Studio</p>
            <h2
              id="contact-modal-title"
              className="font-display text-[44px] lg:text-[56px] leading-[0.92] tracking-[-0.02em] mb-[14px]"
            >
              Start a conversation
            </h2>
            <p className="body-copy text-[#5c5147] mb-[26px]">
              Tell us what you are planning. You can also write directly to{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="underline underline-offset-4 text-[#2a231e]"
              >
                {SITE.email}
              </a>
              .
            </p>

            {submitted ? (
              <div className="py-[28px] border-t border-[#2a231e]/14 flex flex-col gap-[14px]">
                <div className="flex items-center gap-[10px] text-[#2a231e]">
                  <span className="w-[28px] h-[28px] rounded-full bg-[#2a231e] text-[#f4f0e8] inline-flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </span>
                  <span className="label-ui">Preview inquiry ready</span>
                </div>
                <p className="body-copy text-[#5c5147]">
                  This form is a front-end preview until connected to a backend or email
                  service. To reach CloudBrick Studio right now, send your brief directly by
                  email.
                </p>
                <div className="flex flex-wrap gap-[12px] pt-[6px]">
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${formState.service}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formState.name}\nEmail: ${formState.email}\nService: ${formState.service}\n\n${formState.message}`
                    )}`}
                    className="pill-btn bg-[#2a231e] text-[#f4f0e8] border-[#2a231e] hover:bg-[#837463] hover:border-[#837463] label-ui gap-[8px]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in email</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeContact}
                    className="pill-btn text-[#2a231e] border-[#2a231e]/40 label-ui cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                  <label className="flex flex-col gap-[6px]">
                    <span className="label-ui text-[#5c5147]">Your name</span>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full bg-transparent border-b border-[#2a231e]/30 focus:border-[#2a231e] py-[8px] body-copy outline-none rounded-none"
                    />
                  </label>
                  <label className="flex flex-col gap-[6px]">
                    <span className="label-ui text-[#5c5147]">Email</span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full bg-transparent border-b border-[#2a231e]/30 focus:border-[#2a231e] py-[8px] body-copy outline-none rounded-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-[6px]">
                  <span className="label-ui text-[#5c5147]">Service</span>
                  <select
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="w-full bg-transparent border-b border-[#2a231e]/30 focus:border-[#2a231e] py-[8px] body-copy outline-none rounded-none cursor-pointer"
                  >
                    <option value="Website Development">Website Development</option>
                    <option value="Custom Software">Custom Software</option>
                    <option value="CRM Solutions">CRM Solutions</option>
                    <option value="Business Automation">Business Automation</option>
                    <option value="API Integrations">API Integrations</option>
                  </select>
                </label>

                <label className="flex flex-col gap-[6px]">
                  <span className="label-ui text-[#5c5147]">Brief</span>
                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="What are you looking to build or automate?"
                    className="w-full bg-transparent border-b border-[#2a231e]/30 focus:border-[#2a231e] py-[8px] body-copy outline-none rounded-none resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-[12px] pt-[10px]">
                  <button
                    type="submit"
                    className="pill-btn bg-[#2a231e] text-[#f4f0e8] border-[#2a231e] hover:bg-[#837463] hover:border-[#837463] label-ui cursor-pointer"
                  >
                    Prepare inquiry
                  </button>
                  <span className="text-[11px] text-[#5c5147]">
                    No backend connected — opens email draft
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
