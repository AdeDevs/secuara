import {
  ShieldCheck,
  ShieldAlert,
  Users,
  TrendingUp,
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Shield,
  Award,
  Check,
  RefreshCw,
  Key,
  FileText,
  Lock,
  LayoutDashboard,
  Search,
  FileBadge,
} from "lucide-react";
import { PageId } from "../types";
import { motion } from "motion/react";

interface HomeViewProps {
  onNavigate: (pageId: PageId) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const settingsCardVariants = {
    hover: { scale: 1.02, transition: { duration: 0.2 } },
  };

  return (
    <div className="bg-transparent min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* 1. Hero Section */}
      <section className="relative nav-theme-dark min-h-[100svh] flex flex-col justify-center items-center pt-16 pb-16 overflow-hidden bg-slate-950">
        {/* Graph/Notebook Background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] pointer-events-none opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full mx-auto px-4 sm:px-8 lg:px-12 relative z-10 flex flex-col items-center text-center mt-0 lg:mt-12"
        >
          <div className="mb-6 md:mb-8 px-5 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs md:text-sm font-semibold tracking-wide uppercase shadow-sm">
            Your Trusted Security Consulting Advisor
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-5xl text-balance mb-6 md:mb-8">
            Cyber Security Consulting Services
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-3xl mb-6 md:mb-8">
            Moving cyber security in the right direction with comprehensive
            cyber security consulting services.
          </p>

          <p className="text-sm md:text-base text-slate-400/80 max-w-2xl mb-10 md:mb-12">
            Secuara is a proud CMMC-AB RPO & ISO 27001 Implementor Security
            Consulting firm.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => onNavigate("contact")}
              className="w-full sm:w-auto px-5 sm:px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-lg hover:shadow-blue-500/25 transition-all duration-200 flex items-center justify-center min-w-[200px] cursor-pointer"
            >
              Book a Free 20-Minute Call
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. Problem Section */}
      <section className="py-16 md:py-20 bg-transparent mt-12">
        <div className="w-full mx-auto px-4 sm:px-8 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-6 text-balance">
              What's keeping you up at night?
            </h2>
            <p className="text-lg text-slate-600">
              The stakes for security compliance have never been higher. Modern
              organizations face increasing pressure from partners, regulators,
              and customers.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-5 max-w-6xl mx-auto">
            {[
              {
                icon: <ShieldAlert className="w-7 h-7" />,
                title: "Enterprise Deals Stalling",
                desc: `"We need SOC 2 to close this enterprise deal, but our engineering team has no bandwidth and we don't know where to start."`,
                wrapperClass: "bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-200 hover:-translate-y-2 transition-all duration-300 group h-full flex flex-col",
                iconClass: "w-14 h-14 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0"
              },
              {
                icon: <LayoutDashboard className="w-7 h-7" />,
                title: "Regulatory Anxiety",
                desc: `"Our practice is growing incredibly fast, and we're terrified of failing our next audit or experiencing a HIPAA/GDPR data breach."`,
                wrapperClass: "bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg hover:border-amber-200 hover:-translate-y-2 transition-all duration-300 group h-full flex flex-col",
                iconClass: "w-14 h-14 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0"
              },
              {
                icon: <FileBadge className="w-7 h-7" />,
                title: "Questionnaire Fatigue",
                desc: `"Technical security questionnaires are taking us days to fill out, completely draining resources and stalling our sales cycle."`,
                wrapperClass: "bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg hover:border-teal-200 hover:-translate-y-2 transition-all duration-300 group h-full flex flex-col",
                iconClass: "w-14 h-14 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0"
              }
            ].map((item, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx} 
                className={item.wrapperClass}
              >
                <div className={item.iconClass}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed grow">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Summary */}
      <section className="py-16 md:py-20 bg-transparent border-t border-slate-200/60">
        <div className="w-full mx-auto px-4 sm:px-8 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-16 max-w-3xl"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Our Services
            </h2>
            <p className="text-lg text-slate-600 mt-6 leading-relaxed">
              We provide the exact security leadership and execution you need, without the traditional consulting bloat. From acting as your interim CISO to building out tailored compliance frameworks, we integrate directly with your teams to craft defensible security postures that accelerate your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                icon: <Users className="w-6 h-6" />,
                title: "Virtual CISO (vCISO)",
                desc: "Get executive security leadership without the full-time headcount. We guide your security strategy and manage compliance proactively.",
                iconClass: "w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shrink-0",
                btnClass: "flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition self-start cursor-pointer"
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "Compliance Readiness",
                desc: "Prepare for SOC 2, HIPAA, or ISO 27001 audits without the guesswork. We build the frameworks and processes you need to pass.",
                iconClass: "w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shrink-0",
                btnClass: "flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition self-start cursor-pointer"
              },
              {
                icon: <Search className="w-6 h-6" />,
                title: "Security Assessments",
                desc: "Identify and fix vulnerabilities before they become breaches. Actionable insights and remediation plans for your infrastructure.",
                iconClass: "w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 shrink-0",
                btnClass: "flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition self-start cursor-pointer"
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: "Vendor Security Questionnaires",
                desc: "Stop letting security reviews slow down your sales. We handle the technical questions so your team can focus on closing deals.",
                iconClass: "w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 shrink-0",
                btnClass: "flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700 transition self-start cursor-pointer"
              }
            ].map((srv, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx} 
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col"
              >
                <div className={srv.iconClass}>
                  {srv.icon}
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-3">
                  {srv.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-8 flex-1">
                  {srv.desc}
                </p>
                <button
                  onClick={() => onNavigate("services")}
                  className={srv.btnClass}
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="py-16 md:py-20 bg-transparent border-t border-slate-200/60">
        <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-16"
          >
            How It Works
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-0.5 bg-slate-200 -z-10" />
            {[
              { num: "1", title: "Book a call", text: "Schedule a 20-minute discovery call." },
              { num: "2", title: "Get an assessment", text: "We review your current security posture." },
              { num: "3", title: "Get a plan", text: "Receive an actionable remediation roadmap." }
            ].map((step, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx} 
                className="flex flex-col items-center"
              >
                <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl font-bold mb-6 ring-8 ring-slate-50 md:ring-white shadow-sm border border-slate-800">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Social Proof */}
      <section className="py-16 md:py-20 bg-slate-900 text-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="w-full mx-auto px-4 sm:px-8 lg:px-12 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex justify-center text-blue-400">
              <span className="text-6xl font-serif">"</span>
            </div>
            <p className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed mb-8 text-balance">
              Secuara helped us achieve SOC 2 Type II six months ahead of
              schedule, unblocking our biggest enterprise deal to date.
            </p>
            <div className="text-blue-400 font-semibold tracking-wider uppercase text-sm">
              — CEO, HealthTech Startup
            </div>
          </div>
        </motion.div>
      </section>

      {/* 7. Why Choose Us / Value Prop */}
      <section className="py-16 md:py-20 bg-transparent border-t border-slate-200/60 overflow-hidden">
        <div className="w-full mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-6">
                See What Real Security ROI Looks Like.
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Most consulting firms leave you with a generic checklist and an invoice. We build highly operational, defensible security programs that not only satisfy auditors, but prove to your enterprise customers that their data is safe. 
              </p>
              <ul className="space-y-4">
                {[
                  "Accelerated sales cycles via faster questionnaire completion.",
                  "Predictable IT & compliance costs without full-time CISO bloat.",
                  "Zero sleepless nights over incoming regulatory audits.",
                ].map((item, idx) => (
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + idx * 0.1 }}
                    key={idx} 
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-600">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-amber-50 rounded-[3rem] transform rotate-3 scale-105" />
              <div className="bg-slate-900 rounded-[2.5rem] p-5 lg:p-10 relative shadow-2xl text-white">
                 <div className="flex items-center justify-between mb-8">
                   <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                     <Shield className="w-6 h-6 text-blue-400" />
                   </div>
                   <div className="text-sm font-mono tracking-wider text-slate-400 uppercase">Live Metrics</div>
                 </div>
                 <div className="space-y-6">
                   <div>
                     <div className="text-4xl font-bold text-white mb-1">3x</div>
                     <div className="text-slate-400">Faster compliance readiness</div>
                   </div>
                   <div className="h-px bg-white/10 my-4" />
                   <div>
                     <div className="text-4xl font-bold text-white mb-1">100%</div>
                     <div className="text-slate-400">Audit success rate</div>
                   </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. Footer CTA */}
      <section className="bg-blue-600">
        <div className="w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="bg-blue-600 rounded-none py-20 px-4 sm:px-8 md:px-16 text-center relative overflow-hidden flex flex-col items-center justify-center nav-theme-dark"
          >
            {/* Abstract Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2 opacity-60" />
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6 relative z-10 max-w-3xl text-balance">
              Take Control of Your Security Posture Today
            </h2>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mb-10 relative z-10 leading-relaxed font-medium">
              Don't let compliance roadblocks slow down your growth. Get expert, strategic guidance tailored to your specific regulatory and operational needs.
            </p>
            <button
              onClick={() => onNavigate("contact")}
              className="px-10 py-5 bg-slate-950 hover:bg-slate-900 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-slate-900/20 hover:-translate-y-1 transition-all duration-300 relative z-10 flex items-center justify-center gap-3 cursor-pointer"
            >
              Consult with an Expert <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
