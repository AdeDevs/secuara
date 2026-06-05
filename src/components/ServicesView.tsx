/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CheckCircle2,
  ShieldAlert,
  Zap,
  Clock,
  Users,
  Shield,
  Compass,
  Activity,
} from "lucide-react";
import { PageId, ServiceItem } from "../types";
import { motion } from "motion/react";

interface ServicesViewProps {
  onNavigate: (pageId: PageId) => void;
}

export default function ServicesView({ onNavigate }: ServicesViewProps) {
  const services: ServiceItem[] = [
    {
      id: "compliance-risk-assessment",
      title: "Compliance Risk Assessment",
      tagline:
        "Our lead offer. Establish your compliance baseline and prepare for audits securely.",
      description:
        "We audit your operating systems, cloud storage permissions, and access controls against targeted standards (SOC 2, HIPAA, GDPR, or NDPR). We outline exactly where your gaps are and how to resolve them before auditors inspect your files.",
      deliverables: [
        "Complete executive gap analysis report",
        "Customized step-by-step remediation roadmap",
        "Ready-to-use security policy templates",
        "Direct consultation to outline audit pre-qualification",
      ],
      price: "$1,500 flat rate",
      timeline: "2-week delivery",
      ctaText: "Book $1,500 Assessment",
    },
    {
      id: "fractional-ciso",
      title: "Fractional CISO",
      tagline:
        "Professional cybersecurity leadership on-demand, without the full-time C-suite cost.",
      description:
        "Secure senior executive oversight to guide your security operations, answer complex client questionnaires during high-value pilots, and represent your firm before risk committees and enterprise buyers.",
      deliverables: [
        "Boardroom representation & technical sales support",
        "Policy signing authority & compliance team oversight",
        "Vendor risk portfolio evaluations",
        "Internal incident drill coordination",
      ],
      price: "Flexible monthly retainer",
      timeline: "Immediate onboarding disponibles",
      ctaText: "Enquire About Fractional CISO",
    },
    {
      id: "penetration-testing",
      title: "Penetration Testing",
      tagline:
        "Verify your perimeters. Proactively test your defense systems against targeted attacks.",
      description:
        "Our ethical security professionals simulate certified cyberattacks against your public APIs, web servers, cloud containers, and local office perimeters to demonstrate real resilience to investors and third-party buyers.",
      deliverables: [
        "Technical vulnerability audit and threat intelligence reports",
        "Certified proof of penetration test for client compliance reviews",
        "Executive summaries for non-technical team leadership",
        "Direct remediation call with testing engineers",
      ],
      price: "From $3,500",
      timeline: "1-2 weeks delivery",
      ctaText: "Request Security Perimeter Scan",
    },
    {
      id: "managed-security-ops",
      title: "Managed Security Operations",
      tagline:
        "Continuous endpoint detection and active workspace protection, 24/7.",
      description:
        "Active, high-touch oversight designed specifically for smaller practices and fintech offices. We configure endpoint guardians on employee laptops, audit file sharing habits, and coordinate response protocols.",
      deliverables: [
        "Centralized endpoint threat log overview",
        "24/7 active alert coordination and event blockages",
        "Monthly compliance health posture checks",
        "Employee phishing drills and response training",
      ],
      price: "Flat monthly plan",
      timeline: "Continuous coverage",
      ctaText: "Deploy Workspace Ops",
    },
    {
      id: "incident-response",
      title: "Incident Response",
      tagline:
        "React instantly to breaches, malware, and unexpected data leaks.",
      description:
        "Fast, secure assistance when you detect an active concern. We rapidly isolate infected devices, preserve critical evidence for forensic scrutiny, and coordinate notifications to shield your brand from maximum liability.",
      deliverables: [
        "Immediate threat isolation and containment checklist",
        "Data compromise assessments for regulatory filings",
        "Technical cause investigation reports",
        "Postmortem security improvement playbook",
      ],
      price: "Available on retainer or emergency",
      timeline: "Under 4-hour initial SLA",
      ctaText: "Establish Incident Retainer",
    },
    {
      id: "multi-framework-compliance",
      title: "Multi-Framework Compliance",
      tagline:
        "A unified compliance framework combining HIPAA, NDPR, and GDPR requirements.",
      description:
        "Ideal for fintech and health startups serving dual-jurisdictions across Atlanta, London, and Lagos. We build a single security baseline that clears multiple regional regulatory hurdles simultaneously, cutting execution bills in half.",
      deliverables: [
        "Unified HIPAA-GDPR-NDPR mapping spreadsheet",
        "Consolidated data retention policies and access controls",
        "International data transfer agreements template",
        "Staff multi-region regulatory train packs",
      ],
      price: "Custom pricing according to depth",
      timeline: "4-6 weeks implementation",
      ctaText: "Request Unified Compliance Quote",
    },
  ];

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-16 space-y-20">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="px-3 py-1 bg-sky-100 text-sky-800 text-xs font-mono font-semibold uppercase tracking-wider rounded-2xl">
          Service Portfolio
        </span>
        <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
          Clear, plain-language cybersecurity offerings
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          We do not list forty irrelevant line items to look busy. We offer six
          highly accessible, outcome-focused consulting services designed to get
          you compliant and keep you secure.
        </p>
      </motion.div>

      {/* Services Flex */}
      <div className="flex flex-wrap justify-center gap-5">
        {services.map((srv, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            key={srv.id}
            className="w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] min-w-[280px] bg-white border-2 border-slate-200 hover:border-slate-900 rounded-2xl p-5 shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 flex flex-col justify-between relative group cursor-pointer"
          >
            {/* Lead Offer Accent */}
            {idx === 0 && (
              <div className="absolute top-0 -translate-y-1/2 left-6 bg-teal-600 text-white h-6 px-3 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold shadow-md shadow-teal-600/10 flex items-center justify-center">
                Lead Assessment Offer
              </div>
            )}

            <div className="space-y-6">
              {/* Header Info */}
              <div className="space-y-2">
                <div className="flex flex-col gap-1.5 items-start">
                  <span className="text-xs font-mono font-bold text-sky-600 uppercase bg-sky-50 px-2.5 py-1 rounded-2xl">
                    {srv.price}
                  </span>
                  <span className="text-xs font-mono text-slate-500 flex items-center gap-1 bg-slate-50 border border-slate-250/20 px-2.5 py-1 rounded-2xl">
                    <Clock className="w-3 h-3 text-slate-400" /> {srv.timeline}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-950 tracking-tight leading-snug lg:text-xl">
                  {srv.title}
                </h3>
                <p className="text-slate-500 text-xs font-medium italic">
                  {srv.tagline}
                </p>
              </div>

              {/* Main Desc */}
              <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4">
                {srv.description}
              </p>

              {/* Deliverables */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                  What you receive:
                </p>
                <ul className="space-y-2.5">
                  {srv.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 text-xs text-slate-600"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA action */}
            <div className="pt-8 mt-6 border-t border-slate-50">
              <button
                onClick={() => onNavigate("contact")}
                className={`w-full py-3 px-4 rounded-2xl text-xs font-bold text-center transition duration-150 cursor-pointer flex items-center justify-center gap-1.5 ${
                  idx === 0
                    ? "bg-teal-600 text-white hover:bg-teal-700 shadow-md shadow-teal-600/10"
                    : "bg-slate-950 text-white hover:bg-slate-850"
                }`}
              >
                <span>{srv.ctaText}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust and Assurance Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-slate-50 rounded-2xl border-2 border-slate-200 p-5 text-center space-y-6 max-w-full mx-auto hover:border-slate-900 hover:shadow-xl hover:-translate-y-1 transition duration-300"
      >
        <Shield className="w-10 h-10 text-sky-600 mx-auto" />
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-950 tracking-tight">
            Not sure which service clears your prospective client requirements?
          </h3>
          <p className="text-slate-600 text-sm max-w-lg mx-auto">
            Book our free 20-minute gap consultation. We will read your target
            client's security questionnaire and advise exactly which flat-rate
            service clears the block.
          </p>
        </div>
        <div>
          <button
            onClick={() => onNavigate("contact")}
            className="px-6 py-3 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-2xl transition cursor-pointer"
          >
            Schedule Advisory Call
          </button>
        </div>
      </motion.div>
    </div>
  );
}
