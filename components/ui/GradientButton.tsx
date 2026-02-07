"use client";

import { type MouseEvent, useRef } from "react";

interface GradientButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "nav";
  onClick?: () => void;
}

export function GradientButton({
  children,
  variant = "primary",
  onClick,
}: GradientButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // ripple
    const btn = btnRef.current;
    if (!btn) return;
    const ripple = document.createElement("span");
    const rect = btn.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,0.35);
      width:100px;height:100px;
      top:${e.clientY - rect.top - 50}px;
      left:${e.clientX - rect.left - 50}px;
      transform:scale(0);
      animation:ripple 0.6s linear forwards;
      pointer-events:none;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    onClick?.();
  };

  if (variant === "nav") {
    return (
      <button
        ref={btnRef}
        onClick={handleClick}
        className="relative overflow-hidden btn-gradient text-deep-blue px-5 py-2 rounded-full font-bold text-sm
                   shadow-[0_4px_15px_rgba(46,196,182,0.3)]
                   hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(46,196,182,0.5)]
                   transition-all duration-300"
      >
        {children}
        <style>{`@keyframes ripple{to{transform:scale(3);opacity:0}}`}</style>
      </button>
    );
  }

  if (variant === "secondary") {
    return (
      <button
        ref={btnRef}
        onClick={handleClick}
        className="relative overflow-hidden bg-transparent text-white border-2 border-teal px-8 py-3 rounded-full text-lg font-bold
                   hover:bg-teal hover:text-deep-blue hover:-translate-y-1
                   transition-all duration-300"
      >
        {children}
        <style>{`@keyframes ripple{to{transform:scale(3);opacity:0}}`}</style>
      </button>
    );
  }

  // primary (default)
  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className="relative overflow-hidden btn-gradient text-deep-blue px-8 py-3 rounded-full text-lg font-bold
                 shadow-[0_6px_20px_rgba(46,196,182,0.4)]
                 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(46,196,182,0.6)]
                 transition-all duration-300"
    >
      {children}
      <style>{`@keyframes ripple{to{transform:scale(3);opacity:0}}`}</style>
    </button>
  );
}