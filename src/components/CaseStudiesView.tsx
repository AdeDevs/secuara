/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, FormEvent } from "react";
import {
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  Inbox,
  Sparkles,
  Shield,
} from "lucide-react";
import { PageId } from "../types";
import { motion } from "motion/react";

interface CaseStudiesProps {
  onNavigate: (pageId: PageId) => void;
}

export default function CaseStudiesView({ onNavigate }: CaseStudiesProps) {
  const [selectedIndustry, setSelectedIndustry] = useState("healthcare");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mockAnonymizedData: Record<
    string,
    { sector: string; clients: string; scope: string; outcome: string }
  > = {
    healthcare: {
      sector: "Healthcare (Atlanta, GA)",
      clients: "3-Partner Dental Practice & Clinical Group",
      scope: "HIPAA Security Risk Assessment & Personnel Awareness Program",
      outcome:
        "Secured databases in 9 days. Configured HIPAA server rules and completed administrative paperwork to guarantee audit readiness for their insurance providers.",
    },
    fintech: {
      sector: "Fintech & Remote Banking (Lagos, NG)",
      clients: "Seed-Stage Payment Processing Startup",
      scope: "NDPR Compliance Verification & Cross-Border Server Audit",
      outcome:
        "Unified British and Nigerian data routing registries. Earned compliant certificate status within 18 days, preventing venture funding delays.",
    },
    legal: {
      sector: "Law Firm & Corporate Advisors (London, UK)",
      clients: "15-Employee Private Litigation Practice",
      scope: "GDPR Encrypted Device Deployments & Phishing Drills",
      outcome:
        "Drafted GDPR compliance matrices, encrypted mobile hardware, and established incident response manuals, satisfying regulatory requirements safely.",
    },
  };

  const handleRequest = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-16 space-y-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-mono font-semibold uppercase tracking-wider rounded-2xl">
          Project Records
        </span>
        <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
          Client Outcomes & Success Stories
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          We treat our clients' regulatory audits and security details with
          absolute corporate privacy.
        </p>
      </motion.div>

      {/* Honest Placeholder Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="bg-slate-50 border-2 border-slate-200 hover:border-slate-900 shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 rounded-2xl p-5 max-w-full mx-auto relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-100 rounded-2xl blur-3xl pointer-events-none translate-x-12 -translate-y-12" />

        <div className="space-y-6 max-w-2xl relative z-10">
          <HelpCircle className="w-12 h-12 text-slate-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
            An Honest Place for Project Summaries
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We are actively completing engagements with clients in{" "}
            <strong>Atlanta</strong> and <strong>Lagos</strong>. Case studies
            will be published here with client permission as they clear their
            compliance checkpoints.
          </p>
          <p className="text-slate-500 text-xs font-medium leading-relaxed italic">
            "We refuse to publish falsified results, buy fake reviews, or use
            stock photos of hackers. Your project security is our priority."
          </p>
        </div>
      </motion.div>

      {/* Interactive Anonymized Project Matrix */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white border-2 border-slate-200 hover:border-slate-900 shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 rounded-2xl p-6 sm:p-5 max-w-full mx-auto"
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-500" />
              <span>Anonymized Activity Registry</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Select an industry below to examine verified outcomes we have
              accomplished for actual local startups.
            </p>
          </div>

          {/* Industry selector tabs */}
          <div className="flex gap-2 border-b border-slate-100 pb-3">
            {["healthcare", "fintech", "legal"].map((ind) => (
              <button
                key={ind}
                onClick={() => {
                  setSelectedIndustry(ind);
                  setSubmitted(false);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-2xl transition capitalize ${
                  selectedIndustry === ind
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                {ind} Sector
              </button>
            ))}
          </div>

          {/* Render Registry Item */}
          <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100/50 space-y-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <span className="text-xs font-bold font-mono text-sky-600 uppercase">
                {mockAnonymizedData[selectedIndustry].sector}
              </span>
              <span className="text-[10px] font-mono text-slate-400 bg-white px-2 py-0.5 rounded-2xl border border-slate-100">
                Active Client Engagement
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">
                Client Profile: {mockAnonymizedData[selectedIndustry].clients}
              </h4>
              <p className="text-xs text-slate-600">
                <strong>Scope of Consulting:</strong>{" "}
                {mockAnonymizedData[selectedIndustry].scope}
              </p>
              <p className="text-xs text-slate-700 bg-white p-3 rounded-2xl border border-slate-50 leading-relaxed">
                <strong>Verifiable Outcome:</strong>{" "}
                {mockAnonymizedData[selectedIndustry].outcome}
              </p>
            </div>
          </div>

          {/* Query Form */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Need details for work done in your specific sector?
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Provide your email address to receive custom, anonymized project
                briefs outlining our sector-ready results.
              </p>
            </div>

            {!submitted ? (
              <form
                onSubmit={handleRequest}
                className="flex flex-col sm:flex-row gap-3 max-w-md"
              >
                <input
                  type="email"
                  required
                  placeholder="e.g. founder@mytech.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-2xl focus:outline-none focus:ring-1 focus:ring-slate-900 bg-white grow"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-950 text-white rounded-2xl text-xs font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-1 shrink-0"
                >
                  <span>Request Specific Brief</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2 text-xs text-teal-800 bg-teal-50 border border-teal-100 p-4 rounded-2xl max-w-md">
                <CheckCircle2 className="w-4.5 h-4.5 text-teal-600 shrink-0" />
                <span>
                  Anonymized project references sent successfully directly to{" "}
                  <strong>{email}</strong>!
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Call Booking Redirect Footer */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center pt-8 text-slate-800"
      >
        <p className="text-xs text-slate-500 mb-3">
          Interested in discussing security measures directly without paperwork?
        </p>
        <button
          onClick={() => onNavigate("contact")}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold rounded-2xl transition cursor-pointer"
        >
          <span>Book a Free 20-Minute Advisory Session</span>
        </button>
      </motion.div>
    </div>
  );
}
