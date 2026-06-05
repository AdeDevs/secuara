/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Phone,
  Mail,
  MapPin,
  Building,
  ShieldCheck,
  CheckCircle,
  HelpingHand,
} from "lucide-react";
import BookingCalendar from "./BookingCalendar";

export default function ContactView() {
  const contacts = [
    {
      icon: <Phone className="w-5 h-5 text-sky-600 shrink-0" />,
      label: "Direct Consultation Line",
      value: "+1 (678) 557-0950",
      href: "tel:+16785570950",
    },
    {
      icon: <Mail className="w-5 h-5 text-teal-600 shrink-0" />,
      label: "Advisory Dispatch Desk",
      value: "advisors@secuara.com",
      href: "mailto:advisors@secuara.com",
    },
    {
      icon: <MapPin className="w-5 h-5 text-slate-700 shrink-0" />,
      label: "Atlanta Headquarters",
      value: "1273 Metropolitan Ave SE, #160107, Atlanta, GA 30316",
      href: "https://maps.google.com",
    },
  ];

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 py-16 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 bg-sky-100 text-sky-800 text-xs font-mono font-semibold uppercase tracking-wider rounded-2xl">
          Get Started
        </span>
        <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
          Secure and simple advisory scheduling
        </h1>
        <p className="text-slate-600 text-base">
          Book your session directly on our interactive calendar. No mandatory
          compliance software subscription or sales pressure required.
        </p>
      </div>

      {/* Immediate Access Contact Row (Visible without scrolling) */}
      <div
        id="contact-quick-access"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-full mx-auto"
      >
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-start gap-3 p-5 bg-white border-2 border-slate-200 rounded-2xl shadow-sm hover:border-slate-900 hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 group"
          >
            <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-2xl">
              {c.icon}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
                {c.label}
              </p>
              <p className="text-sm font-semibold text-slate-950 mt-1">
                {c.value}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Main Schedular Interface */}
      <div className="pt-4 max-w-full mx-auto">
        <BookingCalendar />
      </div>

      {/* Informative Assurance Board */}
      <div className="bg-slate-50 border-2 border-slate-200 hover:border-slate-900 hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition duration-300 rounded-2xl p-5 max-w-full mx-auto group">
        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
          <HelpingHand className="w-5 h-5 text-sky-600" />
          <span>What to expect on your 20-minute advisory call:</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-slate-600">
          <div className="space-y-1">
            <p className="font-bold text-slate-900">1. Requirement Scramble</p>
            <p className="text-xs">
              We look directly at the specific compliance clause, vendor
              security checklist, or contract demand threatening your close.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-slate-900">2. Technical Gap Check</p>
            <p className="text-xs">
              We diagnose your database permissions, backup schedules, and
              remote logins to locate the easiest path to secure status.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-slate-900">
              3. Remediation Roadmapping
            </p>
            <p className="text-xs">
              You receive a brief remediation roadmap and cost quotation
              outlining the lowest-overhead service that solves the bottleneck.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
