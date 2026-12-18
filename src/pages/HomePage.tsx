import { ArrowRight, Award, MessageCircle, Star } from 'lucide-react';
import { InstituteLogo } from '../components/InstituteLogo';
import { ResilientImage } from '../components/ResilientImage';
import { type PageId } from '../components/Navbar';
import {
  CERTIFICATES_ACHIEVEMENTS,
  COURSES,
  HERO_IMAGE,
  INSTITUTE_INFO,
  SERVICE_PAGE_LIST,
  STUDENT_REVIEWS,
  TRAINERS,
  TRAINING_PROGRAMS,
} from '../data/instituteData';
import { buildWhatsAppUrl } from '../utils/contactLinks';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onApplyCourse: (courseId: string) => void;
}

export function HomePage({ onNavigate, onApplyCourse }: HomePageProps) {
  const { homeWelcome } = INSTITUTE_INFO;
  const whatsappUrl = buildWhatsAppUrl(
    INSTITUTE_INFO.whatsappNumber,
    'Hello NS Institute of Skill Development, I would like admission enquiry details.'
  );

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Launch Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <InstituteLogo size={80} />
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#C81E24]">
                    Vocational &amp; Skill Training Institute · Kolawadi, Pune
                  </p>
                  <p className="text-sm font-semibold tracking-wide text-[#0277B5] flex items-center gap-2">
                    <span>{homeWelcome.motto[0]}</span>
                    <span className="text-[#E31E24]" aria-hidden="true">•</span>
                    <span>{homeWelcome.motto[1]}</span>
                    <span className="text-[#E31E24]" aria-hidden="true">•</span>
                    <span>{homeWelcome.motto[2]}</span>
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-tight text-[#0F2438] headline-balance">
                {homeWelcome.heading}
              </h1>

              <div className="space-y-3 text-base leading-[1.7] text-[#283E52] max-w-[62ch]">
                <p>{homeWelcome.lead}</p>
                <p className="text-sm sm:text-base text-[#425669]">{homeWelcome.explore}</p>
                <p className="text-sm sm:text-base font-semibold text-[#0277B5]">
                  {homeWelcome.closing}
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap shrink-0"
              >
                Apply for Admission
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-[#0F2438] border border-[#C6D7E6] bg-white rounded-lg hover:bg-[#F0F6FA] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Our Courses
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 rounded-xl overflow-hidden border border-[#D8E4EE] bg-[#EAF2F8]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle={INSTITUTE_INFO.titleCaseName}
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#425669]">
              {INSTITUTE_INFO.shortCampusLabel} · {INSTITUTE_INFO.hours}
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Institute Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D8E4EE] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#D8E4EE]">
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5B7083] mb-1">Practical Workshop Ratio</p>
            <p className="font-mono text-xl font-medium tabular-nums text-[#0F2438]">70% Hands-On</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5B7083] mb-1">Experienced Faculty</p>
            <p className="font-mono text-xl font-medium tabular-nums text-[#0277B5]">3–4 Yrs Exp.</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5B7083] mb-1">Core Skill Labs</p>
            <p className="font-mono text-xl font-medium tabular-nums text-[#0F2438]">4 Dedicated Studios</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5B7083] mb-1">WhatsApp Admission Desk</p>
            <p className="font-mono text-xl font-medium tabular-nums text-[#C81E24]">
              {INSTITUTE_INFO.whatsappNumber}
            </p>
          </div>
        </div>
      </section>

      {/* 4 Dedicated Training Service Pages Showcase */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D8E4EE] pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
              Career-Oriented Skill Services
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
              Four Specialized Training Programs for Self-Reliance
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="text-sm font-medium text-[#0277B5] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            View all {COURSES.length} courses →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_PAGE_LIST.map((service) => (
            <article
              key={service.slug}
              className="bg-white border border-[#D8E4EE] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#EAF2F8] border-b border-[#D8E4EE] overflow-hidden">
                  <ResilientImage
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#0277B5] font-mono tabular-nums">
                    <span>{service.code}</span>
                    <span aria-hidden="true" className="text-[#E31E24]">·</span>
                    <span>{service.duration}</span>
                    <span aria-hidden="true" className="text-[#E31E24]">·</span>
                    <span>{service.practicalHours}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#0F2438] leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#425669] leading-relaxed">{service.summary}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-2 text-xs text-[#283E52]">
                    {service.modules.map((mod) => (
                      <li key={mod.title} className="flex items-start gap-1.5">
                        <span className="text-[#E31E24] font-bold" aria-hidden="true">•</span>
                        <span>{mod.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F7FAFD] border-t border-[#D8E4EE] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(service.slug)}
                  className="text-sm font-semibold text-[#0277B5] hover:text-[#015D90] whitespace-nowrap shrink-0"
                >
                  Explore {service.title} →
                </button>
                <button
                  type="button"
                  onClick={() => onApplyCourse(service.courseId)}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap shrink-0"
                >
                  Apply Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experienced Trainers Highlight (3 to 4 Years Experience) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D8E4EE] pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0277B5]">
              Our Trainers Section
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
              Experienced Teachers (3–4 Years Practical Teaching)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-sm font-medium text-[#0277B5] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Meet all trainers &amp; faculty →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="bg-white border border-[#D8E4EE] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#EAF2F8] border-b border-[#D8E4EE] overflow-hidden">
                  <ResilientImage
                    src={trainer.imageUrl}
                    alt={trainer.imageAlt}
                    fallbackTitle={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs font-mono font-semibold text-[#C81E24]">
                    {trainer.experienceYears}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#0F2438]">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0277B5]">{trainer.specialty}</p>
                  <p className="text-xs sm:text-sm text-[#425669] leading-relaxed">{trainer.bio}</p>
                </div>
              </div>
              <div className="px-5 py-3 bg-[#F7FAFD] border-t border-[#E6EEF5]">
                <button
                  type="button"
                  onClick={() => onNavigate(trainer.courseSlug)}
                  className="text-xs font-semibold text-[#0277B5] hover:underline"
                >
                  View course syllabus →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Training Pathways + Certificates & Achievements */}
      <section className="bg-[#F0F6FA] border-y border-[#D8E4EE] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
                  Structured Training Programs
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
                  Learning Schedules Designed for Women &amp; Students
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="text-sm font-medium text-[#0277B5] hover:underline whitespace-nowrap shrink-0"
              >
                See all training programs →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TRAINING_PROGRAMS.slice(0, 2).map((prog) => (
                <div
                  key={prog.id}
                  className="bg-white border border-[#D8E4EE] rounded-xl p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-[#C81E24]">
                      {prog.indexLabel}.
                    </span>
                    <span className="text-xs font-mono text-[#0277B5] tabular-nums">
                      {prog.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F2438]">{prog.title}</h3>
                  <p className="text-sm text-[#425669] leading-relaxed">{prog.description}</p>
                  <p className="text-xs text-[#425669] pt-2 border-t border-[#E6EEF5]">
                    For: {prog.audience}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates & Achievements Showcase */}
          <div className="space-y-6 pt-4 border-t border-[#D8E4EE]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#0277B5] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#C81E24]" aria-hidden="true" />
                  <span>Certificates &amp; Achievements</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
                  Recognized Practical Training &amp; Student Milestones
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="text-sm font-medium text-[#0277B5] hover:underline whitespace-nowrap shrink-0"
              >
                Explore Photo &amp; Video Gallery →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CERTIFICATES_ACHIEVEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-2"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
                    {item.label}
                  </p>
                  <p className="font-mono text-sm font-semibold text-[#0277B5]">{item.metric}</p>
                  <h3 className="font-display text-base font-semibold text-[#0F2438]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#425669] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Student Reviews */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#0277B5]">
            Testimonials &amp; Student Reviews
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438] headline-balance">
            Real Outcomes from Kolawadi, Kesnand &amp; Pune Learners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STUDENT_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="bg-white border border-[#D8E4EE] rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#C81E24]">
                  <Star className="w-3.5 h-3.5 fill-[#E31E24] text-[#E31E24]" aria-hidden="true" />
                  <span>{review.rating}</span>
                </div>
                <blockquote className="text-sm text-[#283E52] leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="pt-4 border-t border-[#E6EEF5] space-y-0.5">
                <p className="text-sm font-semibold text-[#0F2438]">{review.name}</p>
                <p className="text-xs text-[#425669]">{review.role}</p>
                <p className="text-xs font-medium text-[#0277B5]">{review.course}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Calm Campus Visit Invitation */}
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-display text-2xl font-semibold text-[#0F2438]">
              Visit Our Kolawadi, Pune Campus or Chat on WhatsApp
            </h3>
            <p className="text-sm text-[#425669] leading-relaxed">
              Visit {INSTITUTE_INFO.addressLine1}, {INSTITUTE_INFO.addressLine2} Monday through
              Saturday to tour our classrooms, meet our trainers, or message us directly on{' '}
              {INSTITUTE_INFO.phone}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#128C7E] rounded-lg hover:bg-[#0E7468] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp {INSTITUTE_INFO.whatsappNumber}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 text-sm font-medium text-[#0F2438] border border-[#C6D7E6] rounded-lg hover:bg-[#F0F6FA] transition-colors whitespace-nowrap"
            >
              Map &amp; Contact Desk
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admissions')}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap"
            >
              Start Registration
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
