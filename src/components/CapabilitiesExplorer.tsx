import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Fingerprint,
  GraduationCap,
  HardHat,
  Layers,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

interface CapabilityItem {
  id: string;
  title: string;
  shortTitle: string;
  tag: string;
  icon: React.ReactNode;
  summary: string;
  deliverables: string[];
  highlights: { label: string; value: string }[];
  serviceKey: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'portals',
    title: 'Multi-Tenant School & Institutional Portals',
    shortTitle: 'Institutional Portals',
    tag: 'EDUCATION & OPS',
    icon: <GraduationCap className="w-4 h-4" />,
    summary:
      'End-to-end administrative portals engineered to automate admissions, continuous assessments, report card compilation, tuition reconciliation, and parent communication across campuses.',
    deliverables: [
      'Automated terminal result calculation with zero manual rounding errors',
      'Dedicated portals for principals, teachers, bursars, students, and parents',
      'Instant digital report cards and fee receipts accessible on mobile',
      'Strict role-based access control separating academic and financial records'
    ],
    highlights: [
      { label: 'Result Processing', value: '2 Hours vs 2 Weeks' },
      { label: 'Grade Accuracy', value: '100% Automated' },
      { label: 'Access Control', value: 'Role-Isolated' }
    ],
    serviceKey: 'School portal system'
  },
  {
    id: 'ai-assessment',
    title: 'AI Assessment & Computer-Based Testing (CBT)',
    shortTitle: 'AI Assessment & CBT',
    tag: 'LECTURRA ENGINE',
    icon: <Cpu className="w-4 h-4" />,
    summary:
      'Curriculum-aligned AI assessment engines that assist educators in generating WAEC, NECO, and custom term questions, running timed CBT exams, and diagnosing class-wide learning gaps.',
    deliverables: [
      'Automated question bank generation aligned to national and institutional curricula',
      'Instant objective grading with structured performance analytics per student',
      'Anti-malpractice question randomization and timed browser test sessions',
      'Exportable continuous assessment records synced directly to report cards'
    ],
    highlights: [
      { label: 'Exam Prep Time', value: '80% Reduction' },
      { label: 'Curriculum Fit', value: 'WAEC / NECO Ready' },
      { label: 'Grading Speed', value: 'Real-Time' }
    ],
    serviceKey: 'AI Assessment & CBT'
  },
  {
    id: 'biometrics',
    title: 'Hardware-Synced Biometric & RFID Attendance',
    shortTitle: 'Biometric & RFID Sync',
    tag: 'SMARTCHECK',
    icon: <Fingerprint className="w-4 h-4" />,
    summary:
      'Gate and facility verification systems pairing physical RFID/NFC smart cards and biometric terminals with cloud dashboards and instant guardian/HR notifications.',
    deliverables: [
      'Sub-second NFC/RFID and biometric check-in synchronization to cloud logs',
      'Automated SMS and WhatsApp arrival/departure alerts for parents and admins',
      'Anti-proxy timestamp verification for schools, corporate offices, and sites',
      'Audit-ready daily, weekly, and termly attendance compliance exports'
    ],
    highlights: [
      { label: 'Verification Speed', value: '< 1 Second' },
      { label: 'Proxy Prevention', value: 'Hardware Verified' },
      { label: 'Alert Dispatch', value: 'Instant SMS' }
    ],
    serviceKey: 'Attendance & ID systems'
  },
  {
    id: 'construction-qs',
    title: 'Digital Takeoff & Cost Intelligence Suites',
    shortTitle: 'Construction Takeoff',
    tag: 'NEOPPE & TAKEOFFPRO',
    icon: <HardHat className="w-4 h-4" />,
    summary:
      'Precision quantity surveying tools converting CAD and PDF architectural drawings into structured Bills of Quantities (BOQ), material schedules, and live market rate analyses.',
    deliverables: [
      'Direct measurement extraction from PDF and CAD structural blueprints',
      'Automated BESMM4-aligned Bills of Quantities (BOQ) and concrete/rebar schedules',
      'Dynamic material rate databases reflecting Nigerian construction market pricing',
      'Side-by-side subcontractor tender comparison and variance auditing'
    ],
    highlights: [
      { label: 'Takeoff Speed', value: '85% Faster' },
      { label: 'Standard', value: 'BESMM4 Aligned' },
      { label: 'Tender Variance', value: '±1.2% Precision' }
    ],
    serviceKey: 'Construction & QS technology'
  },
  {
    id: 'b2b-commerce',
    title: 'Custom Web Applications & B2B Commerce Hubs',
    shortTitle: 'Enterprise Web Portals',
    tag: 'BESPOKE WEB',
    icon: <ShoppingBag className="w-4 h-4" />,
    summary:
      'Zero-template corporate websites, distributor order consoles, and operations dashboards built from scratch with modern React, TypeScript, and local payment gateway integrations.',
    deliverables: [
      'Custom UI architecture engineered around your brand—no generic templates',
      'Live stock visibility, e-invoicing, credit control, and dispatch tracking',
      'Native Paystack, NIBSS, and institutional bank reconciliation workflows',
      'SEO-ready markup, sub-second page transitions, and custom admin consoles'
    ],
    highlights: [
      { label: 'Payment Rails', value: 'Paystack / NIBSS' },
      { label: 'Load Speed', value: '< 1s LCP Target' },
      { label: 'Codebase', value: '100% Bespoke' }
    ],
    serviceKey: 'Business portals'
  },
  {
    id: 'security-sla',
    title: 'NDPA Compliance, Encryption & Managed SLAs',
    shortTitle: 'Security & NDPA',
    tag: 'INFRASTRUCTURE',
    icon: <ShieldCheck className="w-4 h-4" />,
    summary:
      'Production infrastructure designed for Nigerian data protection mandates—combining isolated tenant storage, encrypted daily backups, full audit trails, and responsive local support.',
    deliverables: [
      'Full alignment with the Nigeria Data Protection Act (NDPA 2023)',
      'AES-256 data-at-rest encryption and TLS 1.3 in-transit protection',
      'Automated daily offsite backups with verified point-in-time recovery',
      'Dedicated engineering support channel with < 4-hour business response SLA'
    ],
    highlights: [
      { label: 'Availability SLA', value: '99.9% Uptime' },
      { label: 'Backups', value: 'Daily Offsite' },
      { label: 'Support SLA', value: '< 4 Business Hrs' }
    ],
    serviceKey: 'Custom Project Inquiry'
  }
];

interface CapabilitiesExplorerProps {
  onRequestScoping: (serviceKey: string) => void;
}

export const CapabilitiesExplorer: React.FC<CapabilitiesExplorerProps> = ({
  onRequestScoping
}) => {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const activeCapability = CAPABILITIES.find(c => c.id === activeId) || CAPABILITIES[0];

  return (
    <section id="capabilities" className="w-full bg-white py-16 sm:py-24 border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12 text-left flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="bg-[#DCFCE7] text-[#093824] text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-md inline-flex items-center gap-1.5 mb-4 border border-[#BBF7D0]">
              <Layers className="w-3.5 h-3.5 text-[#059669]" />
              CORE CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#0B1F17] leading-tight">
              Architecture &amp; Delivery Modules
            </h2>
          </div>
          <p className="text-[#4B5563] text-sm sm:text-base max-w-xl leading-relaxed">
            Explore how we engineer each layer of our platforms—select a capability below to inspect deliverables, operational impact, and technical standards.
          </p>
        </div>

        {/* 2-Column Vertical Split Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* Left Navigation List (5 Cols) */}
          <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="Neotro technical capabilities">
            {CAPABILITIES.map((cap) => {
              const isActive = cap.id === activeCapability.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cap.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[#093824] border-[#093824] text-white shadow-md'
                      : 'bg-[#F7F9F8] border-slate-200 text-[#0B1F17] hover:border-[#059669]/60 hover:bg-emerald-50/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-[#059669] border-emerald-400/40 text-white'
                          : 'bg-white border-slate-200 text-[#093824]'
                      }`}
                    >
                      {cap.icon}
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${
                          isActive ? 'text-[#A7F3D0]' : 'text-[#059669]'
                        }`}
                      >
                        {cap.tag}
                      </span>
                      <span className="text-sm font-bold block truncate">
                        {cap.shortTitle}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive ? 'text-[#34D399] translate-x-0.5' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Specification Panel (7 Cols) */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#F7F9F8] border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] border border-[#BBF7D0] text-[#093824] flex items-center justify-center">
                    {activeCapability.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#059669] uppercase tracking-wider block">
                      {activeCapability.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-[#0B1F17]">
                      {activeCapability.title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
                {activeCapability.summary}
              </p>

              {/* Key Deliverables */}
              <div className="mb-7">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#093824] mb-3 font-mono">
                  KEY DELIVERABLES &amp; CONTROLS
                </h4>
                <ul className="space-y-2.5">
                  {activeCapability.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0B1F17]">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                      <span className="leading-relaxed text-[#374151]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                {activeCapability.highlights.map((metric, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-3.5">
                    <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-slate-500 block">
                      {metric.label}
                    </span>
                    <span className="text-sm font-bold text-[#093824] mt-0.5 block">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Available as standalone deployment or integrated module
              </span>
              <button
                type="button"
                onClick={() => onRequestScoping(activeCapability.serviceKey)}
                className="px-5 py-2.5 rounded-lg bg-[#093824] hover:bg-[#0D4A30] text-white font-bold text-xs sm:text-sm transition-all shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Scope This Solution</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
