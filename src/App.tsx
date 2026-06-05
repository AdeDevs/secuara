/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { PageId } from "./types";
import Navigation from "./components/Navigation";
import HomeView from "./components/HomeView";
import ServicesView from "./components/ServicesView";
import IndustriesView from "./components/IndustriesView";
import CaseStudiesView from "./components/CaseStudiesView";
import AboutView from "./components/AboutView";
import ContactView from "./components/ContactView";
import SEOManager from "./components/SEOManager";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Mail, Phone, Award } from "lucide-react";

const getPageFromPath = (): PageId => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (path === "services") return "services";
  if (path === "industries") return "industries";
  if (path === "case-studies" || path === "case_studies") return "case-studies";
  if (path === "about") return "about";
  if (path === "contact") return "contact";
  return "home";
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromPath);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const pageId = event.state?.pageId || getPageFromPath();
      setActivePage(pageId);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleNavigate = (pageId: PageId) => {
    setActivePage(pageId);
    window.scrollTo(0, 0);
    
    const newPath = pageId === "home" ? "/" : `/${pageId}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState({ pageId }, "", newPath);
    }
  };

  const renderView = () => {
    switch (activePage) {
      case "home":
        return <HomeView onNavigate={handleNavigate} />;
      case "services":
        return <ServicesView onNavigate={handleNavigate} />;
      case "industries":
        return <IndustriesView onNavigate={handleNavigate} />;
      case "case-studies":
        return <CaseStudiesView onNavigate={handleNavigate} />;
      case "about":
        return <AboutView onNavigate={handleNavigate} />;
      case "contact":
        return <ContactView />;
      default:
        return <HomeView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900 relative">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] [background-size:64px_64px] pointer-events-none z-0" />
      <div className="relative z-10 flex flex-col min-h-screen">
      {/* Handles page-by-page automatic title & meta tag SEO updates */}
      <SEOManager pageId={activePage} />

      {/* Navigation Header */}
      <Navigation activePage={activePage} onNavigate={handleNavigate} />

      {/* Main Container Flow */}
      <main
        className={`flex-grow ${activePage !== "home" ? "pt-[80px]" : ""}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Section */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-20 pb-12 nav-theme-dark">
        <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Column 1: Brand & Details */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Secuara Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-bold text-white tracking-tight">
                Secuara
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Compliance-first cybersecurity consulting for regulated firms in
              fintech, legal/professional services, healthcare, and defense.
            </p>
            <div className="space-y-3 text-sm pt-2">
              <a
                href="tel:+16785570950"
                className="flex items-center gap-2 hover:text-blue-400 transition"
              >
                <Phone className="w-4 h-4 text-blue-500" />
                <span className="font-medium">+1 (678) 557-0950</span>
              </a>
              <a
                href="mailto:advisors@secuara.com"
                className="flex items-center gap-2 hover:text-blue-400 transition"
              >
                <Mail className="w-4 h-4 text-blue-500" />
                <span className="font-medium">advisors@secuara.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3 text-sm">
              <button
                onClick={() => handleNavigate("home")}
                className={`text-left hover:text-white transition cursor-pointer font-medium ${activePage === "home" ? "text-white" : "text-slate-400"}`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavigate("services")}
                className={`text-left hover:text-white transition cursor-pointer font-medium ${activePage === "services" ? "text-white" : "text-slate-400"}`}
              >
                Services
              </button>
              <button
                onClick={() => handleNavigate("industries")}
                className={`text-left hover:text-white transition cursor-pointer font-medium ${activePage === "industries" ? "text-white" : "text-slate-400"}`}
              >
                Industries
              </button>
              <button
                onClick={() => handleNavigate("case-studies")}
                className={`text-left hover:text-white transition cursor-pointer font-medium ${activePage === "case-studies" ? "text-white" : "text-slate-400"}`}
              >
                Case Studies
              </button>
              <button
                onClick={() => handleNavigate("about")}
                className={`text-left hover:text-white transition cursor-pointer font-medium ${activePage === "about" ? "text-white" : "text-slate-400"}`}
              >
                About Team
              </button>
            </nav>
          </div>

          {/* Column 3: Credentials / Regional Operations */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Regional Operations
            </h4>
            <div className="space-y-4 text-sm text-slate-400">
              <div className="space-y-1">
                <p className="text-white font-bold tracking-tight">
                  Atlanta Hub
                </p>
                <p className="leading-relaxed">
                  1273 Metropolitan Avenue SE, #160107
                  <br /> Atlanta, Georgia, 30316
                </p>
              </div>
              <div className="flex gap-4 text-xs font-bold text-slate-300 pt-2">
                <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-2xl border border-slate-700">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-2xl"></span>
                  <span>CMMC RPO</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-2xl border border-slate-700">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-2xl"></span>
                  <span>ISO 27001</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Notice, License Rules & Copyright */}
        <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 mt-16 pt-8 border-t border-slate-900 text-center md:text-left space-y-4 md:space-y-0 md:flex md:justify-between md:items-start">
          <div className="space-y-2 md:max-w-2xl text-left">
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              <strong className="text-slate-300">
                Advisory Provision Notice:
              </strong>{" "}
              The consultative services and remediative blueprints provided by
              Secuara LLC are strategic and advisory in nature. They do not
              constitute official legal opinions representation, nor do they
              guarantee absolute regulatory immunity.
            </p>
            <p className="text-xs text-slate-400 font-medium pt-2">
              © 2026 Secuara LLC. Atlanta, London, Lagos. All rights reserved.
            </p>
          </div>
          <div className="shrink-0 text-center md:text-right font-medium text-xs text-slate-500 mt-2 md:mt-0">
            Powered by Secuara
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
