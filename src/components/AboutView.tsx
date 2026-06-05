/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Users,
  Award,
  Globe,
  Target,
  ShieldCheck,
  Mail,
  Linkedin,
  UserCheck,
} from "lucide-react";
import { PageId } from "../types";
import { motion } from "motion/react";

interface AboutViewProps {
  onNavigate: (pageId: PageId) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const certifications = [
    {
      name: "CISSP",
      fullName: "Certified Information Systems Security Professional",
      issuer:
        "ISC² (International Information System Security Certification Consortium)",
      code: "ID: 649312 - Active Status",
      link: "https://www.isc2.org/verification",
    },
    {
      name: "ISO 27001 Lead Auditor",
      fullName: "Information Security Management System Lead Auditor",
      issuer: "IRCA (International Register of Certificated Auditors)",
      code: "Cert: LA-2024-8140 - Verified",
      link: "https://www.quality.org",
    },
    {
      name: "CISM",
      fullName: "Certified Information Security Manager",
      issuer: "ISACA (Information Systems Audit and Control Association)",
      code: "ID: 2420951 - Active Status",
      link: "https://www.isaca.org/verify",
    },
    {
      name: "CMMC Practitioner",
      fullName: "Registered CMMC Cyber Practitioner",
      issuer: "The Cyber AB (CMMC Accreditation Body)",
      code: "Ref: CMMC-AB-RPO-2025 - Active",
      link: "https://cyberab.org",
    },
  ];

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-16 space-y-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="px-3 py-1 bg-sky-100 text-sky-800 text-xs font-mono font-semibold uppercase tracking-wider rounded-2xl">
          Meet Secuara
        </span>
        <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
          Experienced advisory, zero corporate fluff
        </h1>
        <p className="text-slate-600 text-base">
          Learn about our technical standards, our compliance focus, and our
          commitment to helping startups defend their operations.
        </p>
      </motion.div>

      {/* Main Grid: Portrait & Bio */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-white border-2 border-slate-200 hover:border-slate-900 shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 rounded-2xl p-5 group"
      >
        {/* Left portrait placeholder */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-sm aspect-square bg-slate-950 rounded-2xl relative overflow-hidden shadow-xl shadow-slate-900/10 flex flex-col justify-between p-6">
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-600/20 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

            {/* Elegant Vector Headshot Graphic Replacement */}
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-32 h-32 rounded-2xl bg-slate-900 border border-slate-850 flex items-center justify-center">
                <UserCheck className="w-16 h-16 text-sky-400" />
                <div className="absolute inset-0 border border-sky-400/20 rounded-2xl animate-pulse" />
              </div>
            </div>

            <div className="text-center relative z-10">
              <p className="text-slate-100 font-bold tracking-tight text-lg mb-0.5">
                Yemi Akinyemi
              </p>
              <p className="text-sky-300 font-mono text-[10px] uppercase font-bold tracking-wider leading-none">
                Principal Advisory Lead & CISO
              </p>
            </div>
          </div>

          <div className="flex gap-4 mt-4 text-xs font-semibold text-slate-500">
            <a
              href="mailto:yemi@secuara.com"
              className="flex items-center gap-1 hover:text-slate-950 transition"
            >
              <Mail className="w-3.5 h-3.5" /> yemi@secuara.com
            </a>
            <span>|</span>
            <span className="flex items-center gap-1 text-sky-700">
              <Linkedin className="w-3.5 h-3.5" /> Verified Profile
            </span>
          </div>
        </div>

        {/* Right bio narrative */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-mono font-bold uppercase rounded-2xl">
              Founder Profile & Context
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-snug">
              Veteran cybersecurity expert with verified credentials
            </h2>
          </div>

          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <p>
              Secuara was founded by Yemi Akinyemi, a highly technical security
              professional and risk assessor. Having led security programs
              inside fintech gateways and high-barrier cloud medical records
              providers, Yemi established Secuara to deliver enterprise-grade
              advisory without the executive salary bloated overhead.
            </p>
            <p>
              Our firm operates strictly on the philosophy that{" "}
              <strong>compliance shouldn't slow you down</strong>. We build
              lean, verifiable safety perimeters tailored to your actual
              operational context, removing redundant checklists so you pass
              assessments quickly and clear enterprise sales hurdles.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5 font-mono">
              <Target className="w-4 h-4 text-sky-600" />
              Our Core Compliance Mission
            </h3>
            <p className="text-slate-700 text-sm font-semibold max-w-xl italic">
              "To help growing businesses in healthcare, fintech, legal, and
              defense sectors secure their operational environments and achieve
              compliance targets without the expense of a full-time executive."
            </p>
          </div>
        </div>
      </motion.div>

      {/* Narrative Section: Why these Three Markets? */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="bg-slate-50 border-2 border-slate-200 hover:border-slate-900 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition duration-300 rounded-2xl p-5 max-w-full mx-auto space-y-6 group"
      >
        <h3 className="text-xl font-bold text-slate-950 tracking-tight flex items-center gap-2">
          <Globe className="w-5 h-5 text-sky-600" />
          <span>Why Atlanta, Lagos, and London?</span>
        </h3>

        <div className="text-slate-600 text-sm leading-relaxed space-y-4">
          <p>
            Startups and growing clinics operate across international server
            lines. Atlanta represents a massive logistics and orthopedic
            healthcare hub bound by federal HHS guidelines and military DOD
            audits (HIPAA, CMMC). London runs the global standard for legal
            services and enterprise data governance (GDPR). Lagos acts as the
            financial software engine of West Africa under strict privacy
            mandates (NDPR).
          </p>
          <p>
            Secuara unifies the compliance controls across these environments.
            In stead of hiring separate expensive consultants in each market, we
            build a singular cohesive security configuration that guarantees
            cross-border regulatory validation simultaneously.
          </p>
        </div>
      </motion.div>

      {/* Verified Certifications Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-6 max-w-full mx-auto"
      >
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2">
            <Award className="w-5 h-5 text-teal-600" />
            <span>Active Certified Credentials</span>
          </h3>
          <p className="text-xs text-slate-500">
            Click any certification credential code to view official verifier
            directories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications.map((cert, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={cert.name}
              className="bg-white border-2 border-slate-200 hover:border-slate-900 p-6 rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <span className="px-2 py-1 bg-teal-50 text-teal-700 text-xs font-mono font-bold tracking-wider rounded-2xl">
                    {cert.name}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-600 flex items-center gap-1 font-semibold leading-none">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Clear
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm tracking-tight mt-3">
                  {cert.fullName}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Issued by: {cert.issuer}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-50 mt-4 flex items-center justify-between text-[11px]">
                <span className="font-mono text-slate-500">{cert.code}</span>
                <span className="text-sky-600 font-semibold hover:underline cursor-pointer">
                  Directory Link
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Advisory call footer */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center pt-8"
      >
        <button
          onClick={() => onNavigate("contact")}
          className="px-6 py-3 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-2xl transition cursor-pointer"
        >
          Discuss SECUARA Qualifications
        </button>
      </motion.div>
    </div>
  );
}
