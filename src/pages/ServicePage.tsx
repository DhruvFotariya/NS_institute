import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { type PageId } from '../components/Navbar';
import { INSTITUTE_INFO, SERVICE_PAGES, SERVICE_PAGE_LIST } from '../data/instituteData';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import { type ServicePageSlug } from '../utils/courseFilter';

interface ServicePageProps {
  slug: ServicePageSlug;
  onNavigate: (page: PageId) => void;
  onApplyCourse: (courseId: string) => void;
}

export function ServicePage({ slug, onNavigate, onApplyCourse }: ServicePageProps) {
  const service = SERVICE_PAGES[slug];
  const whatsappCourseUrl = buildWhatsAppUrl(
    INSTITUTE_INFO.whatsappNumber,
    `Hello NS Institute, I want syllabus and batch timing details for ${service.title}.`
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-12">
      {/* Top Breadcrumb + Service Switcher Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D8E4EE] pb-5">
        <button
          type="button"
          onClick={() => onNavigate('courses')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0277B5] hover:text-[#015D90] self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Courses
        </button>

        <div
          role="group"
          aria-label="Switch specialized training service"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAF2F8] rounded-lg self-start"
        >
          {SERVICE_PAGE_LIST.map((item) => {
            const active = item.slug === slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(item.slug)}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0277B5] text-white'
                    : 'text-[#425669] hover:text-[#0F2438] hover:bg-white/70'
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Service Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-1">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#C81E24] uppercase">
              {service.kicker}
            </p>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
              {service.title}
            </h1>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#0277B5] tabular-nums">
              <span>{service.code}</span>
              <span aria-hidden="true" className="text-[#E31E24]">·</span>
              <span>{service.duration}</span>
              <span aria-hidden="true" className="text-[#E31E24]">·</span>
              <span>{service.practicalHours}</span>
            </div>

            <p className="text-base text-[#283E52] leading-[1.7]">{service.summary}</p>

            <div className="space-y-1.5 text-sm text-[#425669] pt-1">
              <p>
                <span className="font-semibold text-[#0F2438]">Recommended for:</span>{' '}
                {service.audience}
              </p>
              <p>
                <span className="font-semibold text-[#0F2438]">Faculty Guidance:</span>{' '}
                {service.trainerExperience}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onApplyCourse(service.courseId)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap"
            >
              Apply for {service.title}
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappCourseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#128C7E] rounded-lg hover:bg-[#0E7468] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 rounded-xl overflow-hidden border border-[#D8E4EE] bg-[#EAF2F8]">
            <ResilientImage
              src={service.imageUrl}
              alt={service.imageAlt}
              fallbackTitle={service.title}
              className="w-full h-72 sm:h-96 lg:h-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs text-[#425669] font-mono">
            Batches: {service.batchOptions} · Next intake: {service.nextIntake}
          </p>
        </div>
      </section>

      {/* Curriculum Modules Grid */}
      <section className="space-y-6">
        <div className="border-b border-[#D8E4EE] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0277B5]">Practical Syllabus Modules</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
              What You Will Learn in {service.title}
            </h2>
          </div>
          <span className="text-xs font-mono text-[#5B7083] tabular-nums">
            {service.modules.length} Core Modules
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.modules.map((mod, idx) => (
            <div
              key={mod.title}
              className="bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-2.5"
            >
              <p className="font-mono text-xs font-semibold text-[#C81E24] tabular-nums">
                {String(idx + 1).padStart(2, '0')}.
              </p>
              <h3 className="font-display text-lg font-semibold text-[#0F2438]">{mod.title}</h3>
              <p className="text-sm text-[#425669] leading-relaxed">{mod.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course Details & Benefits */}
      <section className="space-y-6">
        <div className="border-b border-[#D8E4EE] pb-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
            Course Details &amp; Benefits
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
            Why Learners Choose {service.title} at NS Institute
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {service.benefits.map((benefit, index) => (
            <div
              key={benefit}
              className="bg-white border border-[#D8E4EE] rounded-xl p-5 flex items-start gap-3"
            >
              <span className="font-mono text-xs font-semibold text-[#0277B5] pt-0.5 tabular-nums">
                0{index + 1}
              </span>
              <p className="text-sm text-[#283E52] leading-relaxed">{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Opportunities + Quick Registration Strip */}
      <section className="bg-[#F0F6FA] border border-[#D8E4EE] rounded-xl p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-semibold text-[#C81E24] uppercase tracking-wide">
            Career &amp; Self-Reliance Opportunities
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#0F2438]">
            Turn Practical Training into Independent Income
          </h2>
          <ul className="space-y-2.5 text-sm text-[#283E52]">
            {service.careerPathways.map((path) => (
              <li key={path} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0277B5] shrink-0 mt-0.5" />
                <span>{path}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-mono text-[#0277B5]">NS INSTITUTE · {service.code}</p>
            <h3 className="font-display text-lg font-semibold text-[#0F2438]">
              Ready to Reserve Your Seat?
            </h3>
            <p className="text-sm text-[#425669]">
              Small cohorts keep trainer feedback personal. Morning, afternoon, and flexible slots
              are open at our Kolawadi, Pune campus for {service.nextIntake}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onApplyCourse(service.courseId)}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors"
            >
              Register Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2.5 text-sm font-medium text-[#0F2438] border border-[#C6D7E6] bg-white rounded-lg hover:bg-[#F0F6FA] transition-colors"
            >
              Visit Campus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
