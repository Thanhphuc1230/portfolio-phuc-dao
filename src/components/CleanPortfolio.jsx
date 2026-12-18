import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Play,
  X,
  ArrowUpRight,
  Clock,
  MapPin,
  ShieldCheck,
  Terminal,
  Cpu,
  Workflow,
  Database,
  Mail,
  Phone,
  FileCode2,
  Award,
} from 'lucide-react';
import {
  profileData,
  keyImpacts,
  aiProjects,
  migrationCaseStudies,
  techGroups,
  verifiedCredentials,
} from '../data/portfolioData';

export default function CleanPortfolio() {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [modalMedia, setModalMedia] = useState(null); // { type: 'video' | 'image', src, title, subtitle }
  const [invoiceThumbMode, setInvoiceThumbMode] = useState('review'); // 'review' | 'dashboard'

  useEffect(() => {
    if (!modalMedia) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalMedia(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalMedia]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'ai-systems', label: 'AI Automation (3)' },
    { id: 'migrations', label: 'Laravel & Backend (6)' },
    { id: 'stack', label: 'Tech Stack & Credentials' },
  ];

  const showAI = activeTab === 'overview' || activeTab === 'ai-systems';
  const showMigrations = activeTab === 'overview' || activeTab === 'migrations';
  const showStack = activeTab === 'overview' || activeTab === 'stack';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Sticky 56px Top Bar */}
      <header className="sticky top-0 z-40 h-14 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: 28px monochrome icon mark + Title/Subtitle */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded-md bg-[#0F172A] text-white flex items-center justify-center font-mono text-xs font-semibold shrink-0">
              {profileData.brandMark}
            </div>
            <div className="flex items-baseline gap-2 min-w-0 truncate">
              <span className="font-semibold text-sm text-[#0F172A] truncate">
                {profileData.displayName}
              </span>
              <span className="hidden sm:inline text-xs text-[#64748B] truncate">
                AI Automation &amp; Laravel Engineer
              </span>
            </div>
          </div>

          {/* Right: Secondary outline action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={profileData.phoneHref}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>{profileData.phone}</span>
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span className="hidden lg:inline">{profileData.email}</span>
              <span className="lg:hidden">Email</span>
            </a>
            <button
              onClick={handleCopyEmail}
              title="Copy email address"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.8} />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span className="sm:hidden">Copy Email</span>
                </>
              )}
            </button>
            <a
              href={profileData.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F172A] text-white text-xs font-medium hover:bg-[#1E293B] transition-colors"
            >
              <span>Hire on Upwork</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex-1">
        {/* Hero Section */}
        <section className="mb-6">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.8} />
                Verified • Rising Talent
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-[#475569] border border-[#E2E8F0]">
                <MapPin className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.8} />
                {profileData.location}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-[#475569] border border-[#E2E8F0] tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.8} />
                {profileData.availability}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mb-3">
              {profileData.headline}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl mb-3">
              {profileData.bio}
            </p>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-3xl mb-6">
              {profileData.experience}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={profileData.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0F172A] text-white text-sm font-medium hover:bg-[#1E293B] transition-colors"
              >
                <span>View Upwork Profile</span>
                <ExternalLink className="w-4 h-4" strokeWidth={1.8} />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#475569]" strokeWidth={1.8} />
                <span>Send Email</span>
              </a>
              <a
                href={profileData.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#475569]" strokeWidth={1.8} />
                <span>{profileData.phone}</span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" strokeWidth={1.8} />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" strokeWidth={1.8} />
                    <span>{profileData.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Single-row Compact KPI Strip */}
        <section className="mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {keyImpacts.map((kpi) => (
              <div
                key={kpi.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-4 flex flex-col justify-between"
              >
                <span className="text-xs font-medium text-[#64748B] mb-1">
                  {kpi.label}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight tabular-nums font-mono">
                  {kpi.metric}
                </span>
                <span className="text-xs text-[#64748B] mt-1">
                  {kpi.detail}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Clean Underline Tab Bar */}
        <nav
          aria-label="Portfolio sections"
          className="border-b border-[#E2E8F0] mb-8 flex items-center gap-6 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#0F172A] text-[#0F172A]'
                    : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Tab Content */}
        <div key={activeTab} className="space-y-12 animate-fade-slide-up">
          {/* SECTION 1: Featured AI Automation Systems */}
          {showAI && (
            <section aria-labelledby="ai-systems-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase tracking-wider mb-1">
                    <Cpu className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>Production-Ready &amp; Dockerized</span>
                  </div>
                  <h2
                    id="ai-systems-heading"
                    className="text-xl font-bold text-[#0F172A] tracking-tight"
                  >
                    Featured AI Automation Systems
                  </h2>
                </div>
                <span className="text-xs text-[#64748B]">
                  All systems include automated test suites &amp; Docker Compose
                </span>
              </div>

              <div className="space-y-5">
                {aiProjects.map((project) => {
                  const isInvoice = project.id === 'ai-invoice-extractor';
                  const activeThumb = isInvoice
                    ? invoiceThumbMode === 'dashboard'
                      ? project.secondaryThumbnail
                      : project.thumbnail
                    : project.thumbnail;

                  return (
                    <article
                      key={project.id}
                      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg overflow-hidden"
                    >
                      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Left / Main Details */}
                        <div
                          className={
                            project.thumbnail ? 'lg:col-span-7 space-y-4' : 'lg:col-span-12 space-y-4'
                          }
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#0F172A] border border-[#E2E8F0]">
                                {project.code}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 tabular-nums">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.8} />
                                {project.testStatus}
                              </span>
                            </div>
                            <span className="text-xs font-mono text-[#475569] bg-[#F8FAFC] px-2.5 py-1 rounded border border-[#E2E8F0] tabular-nums">
                              {project.roiMetric}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-lg font-bold text-[#0F172A]">
                              {project.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                              {project.subtitle}
                            </p>
                          </div>

                          {/* Highlights */}
                          <ul className="space-y-2">
                            {project.highlights.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-[#475569] leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#0F172A] mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Optional n8n Workflows List */}
                          {project.workflows && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                              {project.workflows.map((wf) => (
                                <div
                                  key={wf.file}
                                  className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]"
                                >
                                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F172A] mb-1.5">
                                    <Workflow className="w-3.5 h-3.5 text-[#475569] shrink-0" strokeWidth={1.8} />
                                    <span className="truncate">{wf.file}</span>
                                  </div>
                                  <p className="text-xs text-[#475569] leading-relaxed">
                                    {wf.summary}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Tech Stack Pills */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded text-xs font-mono bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap items-center gap-2.5 pt-2">
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0F172A] text-white text-xs font-medium hover:bg-[#1E293B] transition-colors"
                            >
                              <FileCode2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                              <span>View GitHub Repo</span>
                              <ExternalLink className="w-3 h-3" strokeWidth={1.8} />
                            </a>

                            {project.demoVideo && (
                              <button
                                onClick={() =>
                                  setModalMedia({
                                    type: 'video',
                                    src: project.demoVideo,
                                    title: project.title,
                                    subtitle: project.subtitle,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                              >
                                <Play className="w-3.5 h-3.5" strokeWidth={1.8} />
                                <span>Watch Demo Video</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Right: Thumbnail + Video Trigger */}
                        {project.thumbnail && (
                          <div className="lg:col-span-5 space-y-2.5">
                            {isInvoice && (
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-mono text-[#64748B]">
                                  Preview Screen
                                </span>
                                <div className="inline-flex rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                                  <button
                                    onClick={() => setInvoiceThumbMode('review')}
                                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                                      invoiceThumbMode === 'review'
                                        ? 'bg-[#FFFFFF] text-[#0F172A] border border-[#E2E8F0]'
                                        : 'text-[#64748B] hover:text-[#0F172A]'
                                    }`}
                                  >
                                    Side-by-Side Review
                                  </button>
                                  <button
                                    onClick={() => setInvoiceThumbMode('dashboard')}
                                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                                      invoiceThumbMode === 'dashboard'
                                        ? 'bg-[#FFFFFF] text-[#0F172A] border border-[#E2E8F0]'
                                        : 'text-[#64748B] hover:text-[#0F172A]'
                                    }`}
                                  >
                                    Dashboard
                                  </button>
                                </div>
                              </div>
                            )}

                            <div className="relative group rounded-md border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
                              <img
                                src={activeThumb}
                                alt={project.title}
                                className="w-full h-auto object-cover aspect-video"
                                loading="lazy"
                              />
                              <div className="p-2.5 bg-[#FFFFFF] border-t border-[#E2E8F0] flex items-center justify-between">
                                <span className="text-xs text-[#64748B] truncate">
                                  MP4 Demo with Subtitles
                                </span>
                                <button
                                  onClick={() =>
                                    setModalMedia({
                                      type: 'video',
                                      src: project.demoVideo,
                                      title: project.title,
                                      subtitle: project.subtitle,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A] hover:underline cursor-pointer"
                                >
                                  <Play className="w-3 h-3" strokeWidth={1.8} />
                                  <span>Play Demo</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* SECTION 2: Laravel Migration & Backend Case Studies */}
          {showMigrations && (
            <section aria-labelledby="migrations-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase tracking-wider mb-1">
                    <Database className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>Zero-Downtime Production Work</span>
                  </div>
                  <h2
                    id="migrations-heading"
                    className="text-xl font-bold text-[#0F172A] tracking-tight"
                  >
                    Laravel Migration &amp; Backend Case Studies
                  </h2>
                </div>
                <span className="text-xs text-[#64748B]">
                  Verified traffic, SEO preservation &amp; latency benchmarks
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {migrationCaseStudies.map((cs, idx) => (
                  <article
                    key={cs.id}
                    className={`bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col justify-between ${
                      idx === migrationCaseStudies.length - 1 && migrationCaseStudies.length % 2 === 1
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <div>
                      {cs.image ? (
                        <button
                          onClick={() =>
                            setModalMedia({
                              type: 'image',
                              src: cs.image,
                              title: cs.title,
                              subtitle: cs.domain,
                            })
                          }
                          className="w-full block border-b border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden cursor-pointer group"
                        >
                          <img
                            src={cs.image}
                            alt={cs.title}
                            className="w-full h-48 object-cover object-top group-hover:opacity-95 transition-opacity"
                            loading="lazy"
                          />
                        </button>
                      ) : (
                        <div className="w-full h-48 border-b border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col justify-between">
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B]">
                            <span>ARCHITECTURE BLUEPRINT</span>
                            <span>4-TIER CLEAN PATTERN</span>
                          </div>
                          <div className="grid grid-cols-4 gap-2 text-center">
                            {['Controller', 'Service', 'Repository', 'Model'].map((layer) => (
                              <div
                                key={layer}
                                className="py-2 px-1 rounded border border-[#E2E8F0] bg-[#FFFFFF] text-[11px] font-mono font-medium text-[#0F172A]"
                              >
                                {layer}
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] pt-2 border-t border-[#E2E8F0]">
                            <span>Loop: Syntax → Contract → Runtime → Cache</span>
                            <span className="text-emerald-700 font-semibold">PHPUnit CI</span>
                          </div>
                        </div>
                      )}

                      <div className="p-5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#64748B]">
                            {cs.code} • {cs.domain}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 tabular-nums">
                            {cs.metricBadge}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                            {cs.title}
                          </h3>
                          {cs.role && (
                            <p className="text-xs font-medium text-[#64748B] mt-0.5">
                              Role: {cs.role}
                            </p>
                          )}
                        </div>

                        <p className="text-sm text-[#475569] leading-relaxed">
                          {cs.summary}
                        </p>

                        {cs.skills && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {cs.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/60">
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        {cs.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="text-[11px] text-[#64748B]">{m.label}</div>
                            <div className="text-xs font-semibold font-mono text-[#0F172A] tabular-nums">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {cs.liveUrl && (
                        <a
                          href={cs.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F172A] hover:underline"
                        >
                          <span>Visit Live Production Site</span>
                          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.8} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* SECTION 3: Tech Stack, Workflow & Credentials */}
          {showStack && (
            <section aria-labelledby="stack-heading" className="space-y-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase tracking-wider mb-1">
                  <Terminal className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Engineering Capabilities</span>
                </div>
                <h2
                  id="stack-heading"
                  className="text-xl font-bold text-[#0F172A] tracking-tight mb-5"
                >
                  Tech Stack &amp; Engineering Workflow
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                  {techGroups.map((group) => (
                    <div
                      key={group.id}
                      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-5"
                    >
                      <h3 className="text-sm font-bold text-[#0F172A] mb-3">
                        {group.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded text-xs font-mono bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* All 20 Core Skills */}
                <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-5">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-3">
                    Core Skills (20)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {profileData.coreSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verified Credentials */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase tracking-wider mb-1">
                  <Award className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Education &amp; Certifications</span>
                </div>
                <h2 className="text-xl font-bold text-[#0F172A] tracking-tight mb-4">
                  Verified Credentials
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {verifiedCredentials.map((cred) => (
                    <div
                      key={cred.title}
                      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-mono font-semibold text-[#0F172A]">
                            {cred.issuer}
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Verified
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                          {cred.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#64748B] mt-2">
                        {cred.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Contact / Hire CTA */}
        <section className="mt-12">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="text-xs font-mono text-[#64748B] uppercase tracking-wider">
                Available for Contract &amp; Full-Stack Delivery
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Ready to ship an AI system or migrate a legacy Laravel app?
              </h2>
              <p className="text-sm text-[#475569] tabular-nums">
                {profileData.availability} • {profileData.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#475569]" strokeWidth={1.8} />
                <span>{profileData.email}</span>
              </a>

              <a
                href={profileData.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#475569]" strokeWidth={1.8} />
                <span>{profileData.phone}</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" strokeWidth={1.8} />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#475569]" strokeWidth={1.8} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={profileData.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0F172A] text-white text-sm font-medium hover:bg-[#1E293B] transition-colors"
              >
                <span>Contact on Upwork</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            © 2026 {profileData.displayName}. Built with React, Tailwind CSS &amp; Clean B2B SaaS Principles.
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
            <a
              href={profileData.phoneHref}
              className="hover:text-[#0F172A] transition-colors"
            >
              {profileData.phone}
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className="hover:text-[#0F172A] transition-colors"
            >
              {profileData.email}
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              GitHub
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profileData.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              Upwork
            </a>
          </div>
        </div>
      </footer>

      {/* Media Preview Modal (Demo Video or Screenshot) */}
      {modalMedia && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalMedia(null)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg max-w-4xl w-full overflow-hidden shadow-lg animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#0F172A] truncate">
                  {modalMedia.title}
                </h3>
                {modalMedia.subtitle && (
                  <p className="text-xs text-[#64748B] truncate">
                    {modalMedia.subtitle}
                  </p>
                )}
              </div>
              <button
                onClick={() => setModalMedia(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-md border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>

            <div className="bg-[#0F172A] flex items-center justify-center">
              {modalMedia.type === 'video' ? (
                <video
                  src={modalMedia.src}
                  controls
                  autoPlay
                  className="w-full max-h-[75vh] object-contain"
                />
              ) : (
                <img
                  src={modalMedia.src}
                  alt={modalMedia.title}
                  className="w-full max-h-[75vh] object-contain bg-[#F8FAFC]"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
