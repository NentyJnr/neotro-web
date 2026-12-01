import React, { useState } from 'react';
import { NeotroLogo } from './NeotroLogo';
import { CULTURE_PILLARS, INITIAL_JOB_OPENINGS } from '../data/careersData';
import type { JobDepartment } from '../types';
import { 
  ArrowLeft, 
  Briefcase, 
  MapPin, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles, 
  Mail,
  Building2,
  Users
} from 'lucide-react';

interface CareersPageProps {
  onBack: () => void;
}

const CAREERS_EMAIL = 'careers@neotroltd.com';

export const CareersPage: React.FC<CareersPageProps> = ({ onBack }) => {
  const [selectedDepartment, setSelectedDepartment] = useState<JobDepartment>('all');
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  const departments: JobDepartment[] = ['all', 'Engineering', 'Product & Design'];

  const filteredJobs = selectedDepartment === 'all'
    ? INITIAL_JOB_OPENINGS
    : INITIAL_JOB_OPENINGS.filter(j => j.department === selectedDepartment);

  const toggleJobExpansion = (jobId: string) => {
    setExpandedJobId(prev => prev === jobId ? null : jobId);
  };

  const getMailtoHref = (subjectTitle: string) => {
    const subject = encodeURIComponent(`Application: ${subjectTitle}`);
    const body = encodeURIComponent(
      `Hello Neotro Team,\n\nI would like to apply for the ${subjectTitle} role.\n\nFull Name:\nPhone / WhatsApp:\nPortfolio / GitHub / LinkedIn:\n\n(Please remember to attach your CV/Resume before sending.)`
    );
    return `mailto:${CAREERS_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#0B1F17] font-sans antialiased">
      
      {/* 1. STICKY TOP HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#093824] hover:text-[#059669] transition-colors py-2 px-3 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <div onClick={onBack} className="cursor-pointer">
              <NeotroLogo size="sm" variant="green" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#openings"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#093824] hover:bg-[#0D4A30] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-xs"
            >
              <Briefcase className="w-4 h-4 text-[#10B981]" />
              <span>View Internships</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="bg-[#DCFCE7] text-[#093824] text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-md inline-flex items-center gap-2 mb-4 border border-[#BBF7D0]">
              <Sparkles className="w-3.5 h-3.5 text-[#059669]" />
              CAREERS &amp; INTERNSHIPS AT NEOTRO LTD
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-display text-[#0B1F17] leading-tight mb-5">
              Build reliable software for modern organizations.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8">
              Start and grow your career alongside our product, design, and software engineering teams. We build custom digital platforms designed around how Nigerian institutions and growing businesses actually operate.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-[#0B1F17]">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F7F9F8] border border-slate-200">
                <Building2 className="w-4 h-4 text-[#059669]" />
                <span>Lagos Headquarters &bull; Ajah / Lekki Corridor</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F7F9F8] border border-slate-200">
                <Users className="w-4 h-4 text-[#059669]" />
                <span>Hybrid &bull; Hands-On Mentorship</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CULTURE & WHY WORK AT NEOTRO */}
      <section className="py-16 sm:py-20 border-b border-slate-200 bg-[#F7F9F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold font-mono tracking-wider text-[#059669] uppercase block mb-1">
              ENGINEERING CULTURE &amp; VALUES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#0B1F17]">
              Why Build Your Career at Neotro
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CULTURE_PILLARS.map((pillar, idx) => (
              <div 
                key={idx}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-colors"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded bg-[#DCFCE7] text-[#093824] text-[11px] font-bold uppercase tracking-wider mb-3">
                    {pillar.badge}
                  </span>
                  <h3 className="text-base font-bold text-[#0B1F17] mb-2 font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CURRENT OPENINGS SECTION */}
      <section id="openings" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="bg-[#DCFCE7] text-[#093824] text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-md inline-block mb-3 border border-[#BBF7D0]">
                INTERNSHIP OPENINGS
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-display text-[#0B1F17]">
                Open Internship Roles
              </h2>
              <p className="text-sm text-[#4B5563] mt-2">
                To apply for any role, send your CV and portfolio/GitHub link directly to{' '}
                <a href={`mailto:${CAREERS_EMAIL}`} className="font-bold text-[#093824] underline hover:text-[#059669]">
                  {CAREERS_EMAIL}
                </a>{' '}
                with the role title as your subject.
              </p>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedDepartment === dept
                      ? 'bg-[#093824] text-white shadow-xs'
                      : 'bg-[#F7F9F8] text-[#4B5563] border border-slate-200 hover:bg-slate-100 hover:text-[#0B1F17]'
                  }`}
                >
                  {dept === 'all' ? 'All Roles' : dept}
                </button>
              ))}
            </div>
          </div>

          {/* Jobs Listing Grid */}
          <div className="space-y-4">
            {filteredJobs.map((job) => {
              const isExpanded = expandedJobId === job.id;
              return (
                <div 
                  key={job.id}
                  className="bg-[#F7F9F8] border border-slate-200/90 rounded-2xl overflow-hidden transition-all hover:border-slate-300"
                >
                  {/* Job Header Bar */}
                  <div className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#DCFCE7] text-[#093824] uppercase tracking-wide">
                          {job.department}
                        </span>
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-white text-slate-600 border border-slate-200">
                          {job.experienceLevel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-white text-slate-600 border border-slate-200 inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {job.location}
                        </span>
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-white text-slate-600 border border-slate-200 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {job.type}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold font-display text-[#0B1F17]">
                        {job.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {job.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleJobExpansion(job.id)}
                        className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <a
                        href={getMailtoHref(job.title)}
                        className="px-5 py-2 rounded-lg bg-[#093824] hover:bg-[#0D4A30] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Apply via Email</span>
                      </a>
                    </div>
                  </div>

                  {/* Expanded Details Drawer */}
                  {isExpanded && (
                    <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 border-t border-slate-200 bg-white">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                        
                        {/* Responsibilities */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#093824] mb-3">
                            What You&rsquo;ll Work On
                          </h4>
                          <ul className="space-y-2">
                            {job.responsibilities.map((resp, i) => (
                              <li key={i} className="text-xs sm:text-sm text-[#4B5563] flex items-start gap-2 leading-relaxed">
                                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Requirements */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#093824] mb-3">
                            What We Look For
                          </h4>
                          <ul className="space-y-2">
                            {job.requirements.map((req, i) => (
                              <li key={i} className="text-xs sm:text-sm text-[#4B5563] flex items-start gap-2 leading-relaxed">
                                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>

                          {job.techStack && (
                            <div className="mt-5">
                              <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                                Tools &amp; Stack
                              </h5>
                              <div className="flex flex-wrap gap-1.5">
                                {job.techStack.map((tech, i) => (
                                  <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs text-slate-500">
                          Send your CV and links directly to{' '}
                          <a href={`mailto:${CAREERS_EMAIL}`} className="font-semibold text-[#093824] underline">
                            {CAREERS_EMAIL}
                          </a>
                        </p>
                        <a
                          href={getMailtoHref(job.title)}
                          className="px-6 py-2.5 rounded-lg bg-[#093824] hover:bg-[#0D4A30] text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Apply for {job.title} &rarr;</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 5. DIRECT EMAIL APPLICATION BANNER */}
          <div className="mt-12 bg-linear-to-r from-[#093824] to-[#0A3321] rounded-2xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="px-3 py-1 rounded bg-emerald-800/60 text-emerald-200 text-xs font-bold uppercase tracking-wider inline-block mb-3 border border-emerald-700/50">
                HOW TO APPLY
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">
                Send your application directly to {CAREERS_EMAIL}
              </h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Attach your CV/Resume along with links to your portfolio, GitHub, or projects you have worked on, and include the internship role in your email subject line.
              </p>
            </div>

            <a
              href={getMailtoHref('Internship Application')}
              className="px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer shadow-md shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>Email {CAREERS_EMAIL}</span>
            </a>
          </div>

        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-[#093824] text-white py-12 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-emerald-200/80">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="hover:text-white transition-colors cursor-pointer font-bold">
              &larr; Return to Neotro Homepage
            </button>
            <span>&bull;</span>
            <span>Careers &amp; Internships</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Neotro Limited. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
};
