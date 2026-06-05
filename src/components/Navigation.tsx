/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";
import { PageId } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface NavigationProps {
  activePage: PageId;
  onNavigate: (pageId: PageId) => void;
}

export default function Navigation({
  activePage,
  onNavigate,
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDarkSection, setIsOverDarkSection] = useState(activePage === "home");

  useEffect(() => {
    // Reset states on nav transitions
    setIsOpen(false);

    const handleScroll = () => {
      const scrolled = window.scrollY > 15;
      setIsScrolled(scrolled);

      const navHeight = 80;
      const darkSections = document.querySelectorAll(".nav-theme-dark");
      let overDark = false;

      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Check if the area 0 to navHeight intersects with the section
        if (rect.top <= navHeight && rect.bottom >= 0) {
          overDark = true;
        }
      });

      setIsOverDarkSection(overDark);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Observer to handle route changes and layout shifts globally
    const observer = new MutationObserver(() => handleScroll());
    observer.observe(document.body, { childList: true, subtree: true });

    // Run immediately to establish initial state snapshot
    handleScroll();
    
    // Sequence of checks for smooth entrance
    const timers = [
      setTimeout(handleScroll, 50),
      setTimeout(handleScroll, 100),
      setTimeout(handleScroll, 300)
    ];
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [activePage]);

  const handleLinkClick = (id: PageId) => {
    onNavigate(id);
    setIsOpen(false);
  };

  const links: { id: PageId; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "industries", label: "Industries" },
    { id: "case-studies", label: "Case Studies" },
    { id: "about", label: "About" },
  ];

  // Determine if header should adopt the light/solid theme
  const isLightTheme = !isOverDarkSection;

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isOpen 
          ? "bg-transparent border-b border-transparent"
          : isScrolled
            ? isLightTheme
              ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
              : "bg-slate-950/95 backdrop-blur-md border-b border-white/5 shadow-sm"
            : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Main Bar */}
      <div className="relative z-50 w-full mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick("home")}
            className="flex items-center gap-2.5 group hover:opacity-90 transition text-left cursor-pointer"
          >
            <img
              src="/logo.png"
              alt="Secuara Logo"
              className="w-10 h-10 object-contain"
            />
            <span
              className={`text-xl font-bold tracking-tight block leading-none font-sans transition-colors ${
                isLightTheme ? "text-slate-900" : "text-white"
              }`}
            >
              Secuara
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {links.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-4 py-2 text-sm font-semibold transition duration-150 cursor-pointer ${
                    isLightTheme
                      ? isActive
                        ? "text-blue-600"
                        : "text-slate-600 hover:text-blue-600"
                      : isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Button */}
          <div className="hidden md:block">
            <button
               onClick={() => handleLinkClick("contact")}
               className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition duration-200 cursor-pointer"
            >
              Book a call
            </button>
          </div>

          {/* Mobile responsive toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition ${
                isLightTheme
                  ? "text-slate-700 hover:text-slate-950"
                  : "text-white hover:text-slate-200"
              }`}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className={`fixed inset-0 w-screen h-[100svh] z-40 flex flex-col justify-between pt-24 transition-colors duration-300 ${
              isLightTheme
                ? "bg-white text-slate-900"
                : "bg-slate-950 text-white"
            }`}
          >
            {/* Vertical Menu Navigation Options */}
            <div className="flex-grow flex flex-col justify-center items-center px-4 sm:px-8">
              <nav className="flex flex-col gap-6 text-center">
                {links.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleLinkClick(link.id)}
                      className={`text-3xl font-bold tracking-tight cursor-pointer ${
                        isLightTheme
                          ? isActive
                            ? "text-blue-600"
                            : "text-slate-650 hover:text-blue-600"
                          : isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Direct Session Booking button */}
            <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 pb-8">
              <button
                onClick={() => handleLinkClick("contact")}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold text-center rounded-2xl shadow-xl shadow-blue-500/10 cursor-pointer"
              >
                Book a call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
