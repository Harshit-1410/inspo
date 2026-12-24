"use client";

import React from "react";

interface CircleButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
}

export function CircleButton({
  label,
  onClick,
  href,
  tone = "light",
  size = "lg",
  className = "",
}: CircleButtonProps) {
  const strokeColor = tone === "light" ? "rgba(244,240,232,0.85)" : "rgba(42,35,30,0.82)";
  const trackColor = tone === "light" ? "rgba(244,240,232,0.28)" : "rgba(42,35,30,0.22)";
  const textColor = tone === "light" ? "text-[#f4f0e8]" : "text-[#2a231e]";
  const sizeClass =
    size === "lg"
      ? "w-[165px] h-[165px] lg:w-[187.2px] lg:h-[187.2px]"
      : "w-[136px] h-[136px] lg:w-[140.4px] lg:h-[140.4px]";

  const content = (
    <>
      <svg
        viewBox="0 0 210 210"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full -rotate-90"
      >
        <circle
          cx="105"
          cy="105"
          r="103.5"
          stroke={trackColor}
          strokeWidth="1"
        />
        <circle
          cx="105"
          cy="105"
          r="103.5"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeDasharray="27.1 650.31"
          className="circle-btn-arc"
        />
        <circle
          cx="105"
          cy="105"
          r="103.5"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeDasharray="27.1 650.31"
          transform="rotate(180 105 105)"
          className="circle-btn-arc"
        />
      </svg>
      <span
        className={`relative z-10 label-ui text-center max-w-[104px] leading-[1.35] ${textColor}`}
      >
        {label}
      </span>
    </>
  );

  const baseClass = `circle-btn relative inline-flex items-center justify-center rounded-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#837463] ${sizeClass} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}
