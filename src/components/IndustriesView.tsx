/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Activity,
  ShieldCheck,
  Landmark,
  Scale,
  Briefcase,
} from "lucide-react";
import { PageId, IndustryItem } from "../types";
import { motion } from "motion/react";

interface IndustriesViewProps {
  onNavigate: (pageId: PageId) => void;
}

export default function IndustriesView({ onNavigate }: IndustriesViewProps) {
  const industries: IndustryItem[] = [
    {
      id: "healthcare-hipaa",
      title: "Healthcare & Clinical Practices",
      regulation: "HIPAA (Health Insurance Portability & Accountability Act)",
      focus: "Atlanta Focus",
      anxiety:
        "Practice managers and medical clinic directors are highly anxious about sudden patient record leaks and catastrophic ransomware shutdowns. A single compromised workstation or insecure cloud storage folder triggers severe DHHS federal investigations and immense civil penalties that can bankrupt a neighborhood provider.",
      paragraphs: [
        "Secure patient records without complicating your clinics daily schedule. We assess your physical and cloud databases against strict HIPAA Administrative and Technical Safeguards, lock down unencrypted devices, and verify access logs.",
        "We deliver straightforward, battle-tested compliance templates, compile your official Security Risk Assessment (SRA) paperwork, and prepare your personnel for external audit reviews in under two weeks.",
      ],
    },
    {
      id: "fintech-financial",
      title: "Fintech & Financial Agencies",
      regulation: "NDPR (Nigeria Data Protection Regulation), GDPR & SOC 2",
      focus: "Lagos & London Focus",
      anxiety:
        "Fintech founders trying to secure local banking APIs or finalize venture capital rounds are routinely blocked by strict international data assessments. Consolidating cross-border logs across European cloud providers and West African transaction hubs without standard framework verification causes major merchant friction.",
      paragraphs: [
        "Establish direct compliance and secure capital. We design an integrated, dual-market security framework that satisfies both London-focused GDPR mandates and West African NDPR standards simultaneously, preventing double the software costs.",
        "We deliver verified SOC 2 control matrices, manage penetration testing checklists, and handle your data protection audit documents to clear vendor due diligence for banking partners.",
      ],
    },
    {
      id: "legal-professional",
      title: "Legal & Professional Services",
      regulation: "GDPR (UK / European General Data Protection Regulation)",
      focus: "London Focus",
      anxiety:
        "Law firms and partner-led practices hold highly confidential, market-moving client files, making them primary targets for corporate industrial leaks. Under GDPR limits, an accidental email compromise or unprotected laptop theft triggers severe statutory fines up to 4% of global turnover.",
      paragraphs: [
        "Deter elite hackers and assure your clients of extreme privacy. We lock down remote networks for your remote staff, configure seamless email encryption rules, and verify client case file storage security.",
        "We replace confusing jargon with clean, practical guidelines. We provide your practice with a ready-made GDPR-compliant incident response log and verify that your internal documentation satisfies security audits.",
      ],
    },
    {
      id: "defense-contractors",
      title: "Defense Contractors",
      regulation: "CMMC (Cybersecurity Maturity Model Certification)",
      focus: "US Focus",
      anxiety:
        "Companies bidding for Department of Defense supply chain contracts or manufacturing prototypes must prove compliance with strict military security guidelines. A lack of verifiable compliance logs results in instant disqualification from lucative federal programs.",
      paragraphs: [
        "Qualify for high-value government defense contracts. As a qualified security advisory group well-versed in NIST SP 800-171 systems, we systematically prepare your business structure to pass military-level cyber assessments.",
        "We help your staff document system security plans, resolve technical vulnerabilities, and provide certified support to guarantee you achieve targeted CMMC readiness.",
      ],
    },
  ];

  const getIcon = (id: string) => {
    switch (id) {
      case "healthcare-hipaa":
        return <Activity className="w-8 h-8 text-rose-600" />;
      case "fintech-financial":
        return <Landmark className="w-8 h-8 text-sky-600" />;
      case "legal-professional":
        return <Scale className="w-8 h-8 text-indigo-600" />;
      case "defense-contractors":
        return <Briefcase className="w-8 h-8 text-slate-700" />;
      default:
        return <ShieldCheck className="w-8 h-8 text-sky-600" />;
    }
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-16 space-y-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="px-3 py-1 bg-sky-100 text-sky-800 text-xs font-mono font-semibold uppercase tracking-wider rounded-2xl">
          Target Sectors
        </span>
        <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
          Specialized compliance for high-barrier industries
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          Different industries face different anxieties. We do not do generic
          security—we provide tailored regulatory programs for the exact
          requirements of your sector.
        </p>
      </motion.div>

      {/* Industries Layout */}
      <div className="space-y-12">
        {industries.map((ind, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            key={ind.id}
            className="bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:border-slate-900 hover:-translate-y-1 transition duration-300 cursor-pointer group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Side: Meta & Anxiety */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                    {getIcon(ind.id)}
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 bg-slate-150 text-slate-700 text-[10px] font-mono font-bold tracking-wide uppercase rounded-2xl">
                      {ind.focus}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight mt-1">
                      {ind.title}
                    </h2>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block font-mono">
                    Regulation: {ind.regulation}
                  </span>
                  <div className="bg-rose-50/50 border border-rose-100/40 rounded-2xl p-4">
                    <p className="text-xs font-semibold text-rose-800 uppercase tracking-wider mb-1">
                      Core Anxiety Explained:
                    </p>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      {ind.anxiety}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: What Secuara Does About It */}
              <div className="lg:col-span-7 space-y-6 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100 pt-6 lg:pt-0">
                <span className="text-xs font-black uppercase text-slate-900 tracking-wider block">
                  What Secuara Does About It
                </span>

                <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
                  {ind.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => onNavigate("contact")}
                    className="px-5 py-2.5 border border-slate-900 text-slate-900 hover:bg-slate-950 hover:text-white rounded-2xl text-xs font-semibold tracking-wide transition cursor-pointer"
                  >
                    Discuss {ind.focus.replace(" Focus", "")} Compliance
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="bg-slate-950 text-white rounded-2xl p-5 text-center space-y-6 max-w-full mx-auto border-2 border-slate-800"
      >
        <h3 className="text-2xl font-bold tracking-tight">
          Achieve verifiable compliance today
        </h3>
        <p className="text-slate-300 text-sm max-w-lg mx-auto">
          We help digital medical groups, cross-border fintech firms, law
          practices, and federal contractors achieve launch-ready security
          status. Let's discuss your targets.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onNavigate("contact")}
            className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold text-xs rounded-2xl transition cursor-pointer"
          >
            Review Your Compliance Goals
          </button>
        </div>
      </motion.div>
    </div>
  );
}
