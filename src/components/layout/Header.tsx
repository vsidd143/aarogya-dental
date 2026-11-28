"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/data/content";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Phone,
  Sparkles,
} from "lucide-react";

interface NavLinkItem {
  name: string;
  href: string;
  hasDropdown?: boolean;
}

const navItems: NavLinkItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Doctors", href: "/doctors" },
  { name: "Gallery", href: "/gallery" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "FAQ", href: "/faq" },
];

export default function Header() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Animated cursor states for the navbar
  const navContainerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [cursorStyle, setCursorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);

  // Close menus on route change without cascading effect render
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateHeaderState = () => {
      const currentScrollY = window.scrollY;

      // Show on scroll up, hide on scroll down (after 120px)
      if (currentScrollY > 120) {
        setIsScrolled(true);
        if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 8) {
          setIsVisible(false); // scrolling down
        } else if (lastScrollY - currentScrollY > 8) {
          setIsVisible(true); // scrolling up
        }
      } else {
        setIsScrolled(false);
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;

      // Detect section theme under header
      const headerPoint = 50;
      const elementsUnderHeader = document.elementsFromPoint(
        window.innerWidth / 2,
        headerPoint
      );

      let foundDark = false;
      for (const el of elementsUnderHeader) {
        const themeEl = el.closest("[data-section-theme]");
        if (themeEl) {
          const theme = themeEl.getAttribute("data-section-theme");
          if (theme === "dark" || theme === "midnight") {
            foundDark = true;
          }
          break;
        }
      }

      // Inner pages top hero
      if (pathname !== "/" && currentScrollY < 350) {
        foundDark = true;
      }

      setIsDarkSection(foundDark);
    };

    window.addEventListener("scroll", updateHeaderState, { passive: true });
    updateHeaderState();

    return () => window.removeEventListener("scroll", updateHeaderState);
  }, [pathname]);

  // Track cursor position inside header for subtle radial spotlight & cursor follower
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Move sliding pill to hovered link
  const handleLinkHover = (e: React.MouseEvent<HTMLElement>) => {
    if (!navContainerRef.current) return;
    const parentRect = navContainerRef.current.getBoundingClientRect();
    const linkRect = e.currentTarget.getBoundingClientRect();
    setCursorStyle({
      left: linkRect.left - parentRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  };

  const handleLinkLeave = () => {
    setCursorStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const isHeroAtTop = pathname === "/" && !isScrolled;

  // Text color based on section theme
  const textColor = isHeroAtTop
    ? "text-[#0B2A7A]"
    : isDarkSection
    ? "text-white"
    : "text-[#0B2A7A]";

  return (
    <>
      <header
        ref={headerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => {
          setIsHeaderHovered(false);
          handleLinkLeave();
        }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isScrolled
            ? isDarkSection
              ? "bg-[#06163F]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
              : "bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-sm"
            : "bg-transparent"
        }`}
      >
        {/* Animated Radial Cursor Glow Effect that follows cursor across the navbar */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 overflow-hidden"
          style={{
            opacity: isHeaderHovered ? 1 : 0,
            background: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, ${
              isDarkSection
                ? "rgba(18, 164, 219, 0.16)"
                : "rgba(18, 164, 219, 0.12)"
            }, transparent 80%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative z-10">
          {/* Left: Brand Logo & Arch Crest */}
          <Link href="/" className="flex items-center gap-3 group relative shrink-0">
            <div
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-1 ${
                isHeroAtTop || (!isDarkSection && isScrolled)
                  ? "border-[#0B2A7A]/30 bg-white/70 shadow-sm group-hover:border-[#12A4DB]"
                  : "border-white/30 bg-white/10 shadow-sm group-hover:border-cyan-400 group-hover:bg-white/20"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`w-5 h-5 transition-colors ${
                  isHeroAtTop || (!isDarkSection && isScrolled)
                    ? "text-[#0B2A7A] group-hover:text-[#12A4DB]"
                    : "text-white group-hover:text-cyan-300"
                }`}
              >
                <path
                  d="M5 19C5 11 8 6 12 6C16 6 19 11 19 19"
                  strokeLinecap="round"
                />
                <path
                  d="M8.5 19C8.5 13.5 10 9.5 12 9.5C14 9.5 15.5 13.5 15.5 19"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg sm:text-xl font-bold tracking-tight transition-colors duration-300 ${textColor}`}
              >
                Aarogya Dental
              </span>
              <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#12A4DB] font-semibold -mt-1 hidden sm:block">
                South Mumbai
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links with Animated Cursor Pill Effect */}
          <div
            ref={navContainerRef}
            className="hidden lg:flex items-center relative rounded-full p-1 border transition-colors duration-300 bg-white/10 backdrop-blur-md border-white/15 shadow-sm"
            style={{
              backgroundColor: isDarkSection
                ? "rgba(255, 255, 255, 0.04)"
                : "rgba(255, 255, 255, 0.65)",
              borderColor: isDarkSection
                ? "rgba(255, 255, 255, 0.12)"
                : "rgba(11, 42, 122, 0.1)",
            }}
          >
            {/* The Animated Hover Sliding Pill (Cursor Effect) */}
            <span
              className="pointer-events-none absolute top-1 bottom-1 rounded-full transition-all duration-300 ease-out z-0 shadow-sm"
              style={{
                transform: `translateX(${cursorStyle.left}px)`,
                width: `${cursorStyle.width}px`,
                opacity: cursorStyle.opacity,
                backgroundColor: isDarkSection
                  ? "rgba(18, 164, 219, 0.22)"
                  : "rgba(11, 42, 122, 0.08)",
                border: isDarkSection
                  ? "1px solid rgba(18, 164, 219, 0.4)"
                  : "1px solid rgba(11, 42, 122, 0.15)",
                backdropFilter: "blur(4px)",
              }}
            />

            {navItems.map((item) => {
              const isActive = pathname === item.href;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href={item.href}
                      onMouseEnter={handleLinkHover}
                      className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors flex items-center gap-1 ${
                        isActive
                          ? "text-[#12A4DB] font-semibold"
                          : `${textColor} hover:text-[#12A4DB]`
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {/* Services Dropdown */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full -left-6 pt-3 w-80 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="bg-[#06163F]/95 backdrop-blur-2xl border border-cyan-400/25 rounded-2xl p-3 shadow-2xl text-white">
                          <div className="text-[10px] uppercase font-mono tracking-widest text-cyan-400/80 px-3 py-1.5 border-b border-white/10 flex items-center justify-between">
                            <span>Clinical Disciplines</span>
                            <Sparkles className="w-3 h-3 text-cyan-400" />
                          </div>
                          {siteContent.services.map((svc) => (
                            <Link
                              key={svc.id}
                              href={`/services#${svc.id}`}
                              className="group flex flex-col px-3 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                            >
                              <span className="text-sm font-serif font-medium text-white group-hover:text-cyan-300 flex items-center justify-between">
                                {svc.title}
                                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-cyan-400" />
                              </span>
                              <span className="text-xs text-white/50 line-clamp-1 mt-0.5">
                                {svc.subtitle}
                              </span>
                            </Link>
                          ))}
                          <div className="pt-2 mt-1 border-t border-white/10 px-2">
                            <Link
                              href="/services"
                              className="text-xs text-center block py-1.5 text-cyan-300 hover:text-white font-medium"
                            >
                              Explore All Treatments →
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={handleLinkHover}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-[#12A4DB] font-semibold"
                      : `${textColor} hover:text-[#12A4DB]`
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right: Phone Contact & Primary CTA Button */}
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={`tel:${siteContent.contact.primaryPhone.replace(/\s+/g, "")}`}
              className={`hidden sm:flex items-center gap-1.5 text-xs font-mono tracking-wider transition-colors ${textColor} hover:text-[#12A4DB]`}
            >
              <Phone className="w-3.5 h-3.5 text-[#12A4DB]" />
              <span>{siteContent.contact.primaryPhone}</span>
            </a>

            {/* Magnetic Pill CTA Button with Interactive Hover Effect */}
            <a
              href="#footer-booking"
              className="relative group overflow-hidden rounded-full py-2.5 px-5 bg-gradient-to-r from-cyan-400 via-cyan-300 to-[#12A4DB] text-slate-950 font-semibold text-xs tracking-wider uppercase shadow-[0_4px_18px_rgba(18,164,219,0.3)] hover:shadow-[0_6px_25px_rgba(18,164,219,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5"
            >
              <span>Book A Call</span>
              <span className="text-sm font-light text-slate-800 group-hover:translate-x-0.5 group-hover:rotate-90 transition-transform duration-300">
                +
              </span>
            </a>

            {/* Mobile Menu Trigger (Visible on < lg) */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                isDarkSection ? "text-white hover:bg-white/10" : "text-[#0B2A7A] hover:bg-black/5"
              }`}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
          />

          {/* Drawer Panel */}
          <div className="relative ml-auto w-full max-w-sm bg-[#06163F] text-white h-full shadow-2xl flex flex-col justify-between p-7 sm:p-8 z-10 animate-in slide-in-from-right duration-300 overflow-y-auto border-l border-white/10">
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg border border-white/30 flex items-center justify-center bg-white/10">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4 text-cyan-300"
                    >
                      <path
                        d="M5 19C5 11 8 6 12 6C16 6 19 11 19 19"
                        strokeLinecap="round"
                      />
                      <path
                        d="M8.5 19C8.5 13.5 10 9.5 12 9.5C14 9.5 15.5 13.5 15.5 19"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <span className="font-serif text-lg font-bold text-white">
                    Aarogya Dental
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links in Mobile Drawer */}
              <nav className="flex flex-col gap-4 pt-6">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Us", href: "/about" },
                  { name: "Clinical Disciplines", href: "/services" },
                  { name: "Our Doctors", href: "/doctors" },
                  { name: "Smile Gallery", href: "/gallery" },
                  { name: "Patient Reviews", href: "/testimonials" },
                  { name: "FAQ", href: "/faq" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-xl font-light text-white/90 hover:text-cyan-300 transition-colors flex items-center justify-between py-1 group"
                  >
                    <span>{item.name}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-cyan-400" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Drawer Footer */}
            <div className="pt-6 border-t border-white/10 mt-6 flex flex-col gap-4 text-xs font-mono text-white/60">
              <div className="flex items-center gap-2 text-white/80">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <a
                  href={`tel:${siteContent.contact.primaryPhone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {siteContent.contact.primaryPhone}
                </a>
              </div>
              <a
                href="#footer-booking"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-pill-cyan text-center justify-center !py-3 !text-xs uppercase tracking-wider font-semibold"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
