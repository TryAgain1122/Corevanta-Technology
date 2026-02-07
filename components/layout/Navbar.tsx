"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { GradientButton } from "@/components/ui/GradientButton";
import { NAV_LINKS } from "@/libs/data";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Track which section is currently in view
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`);
          }
        },
        { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleSmooth = (href: string) => {
    setIsMenuOpen(false);
    setActiveSection(href);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <nav
        className="fixed top-0 w-full z-[1000] flex items-center justify-between px-[5%] py-6
                   bg-[rgba(13,59,102,0.95)] backdrop-blur-[10px]
                   shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                   animate-slide-down"
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo/logo.png"
            alt="Corevanta Technologies"
            width={56}
            height={56}
            className="w-14 h-14 object-contain"
          />
          <span className="text-white text-[1.8rem] font-bold">COREVANTA</span>
        </div>

        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleSmooth(link.href);
                }}
                className={`relative font-medium transition-colors duration-300
                           after:content-[''] after:absolute after:bottom-[-5px] after:left-0
                           after:h-0.5 after:bg-gold after:transition-all after:duration-300
                           ${
                             activeSection === link.href
                               ? "text-gold after:w-full"
                               : "text-white after:w-0 hover:text-gold hover:after:w-full"
                           }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <GradientButton
            variant="nav"
            onClick={() => handleSmooth("#contact")}
          >
            Get Started
          </GradientButton>
        </div>

        {/* Hamburger button - mobile only */}
        <button
          className="md:hidden relative z-[1010] flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-[rgba(13,59,102,0.98)] backdrop-blur-md
                    flex flex-col items-center justify-center gap-8
                    transition-all duration-300 md:hidden
                    ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              handleSmooth(link.href);
            }}
            className={`text-2xl font-semibold transition-colors duration-300
                        ${activeSection === link.href ? "text-gold" : "text-white hover:text-teal"}`}
          >
            {link.label}
          </a>
        ))}
        <GradientButton
          variant="primary"
          onClick={() => handleSmooth("#contact")}
        >
          Get Started
        </GradientButton>
      </div>
    </>
  );
};

export default Navbar;
