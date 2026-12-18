import { Award } from 'lucide-react';
import { InstituteLogo } from '../components/InstituteLogo';
import { ResilientImage } from '../components/ResilientImage';
import { type PageId } from '../components/Navbar';
import {
  CERTIFICATES_ACHIEVEMENTS,
  HERO_IMAGE,
  INSTITUTE_INFO,
  TRAINERS,
} from '../data/instituteData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const PILLARS = [
  {
    number: '01',
    title: 'Quality Practical Education',
    detail:
      'Every module balances clear conceptual instruction with supervised lab hours on embroidery frames, vanity stations, Mehendi cones, and desktop workstations.',
  },
  {
    number: '02',
    title: 'Confidence & Self-Reliance',
    detail:
      'Small cohorts capped at 16 learners ensure instructors mentor each student calmly—helping women and students build lasting creative and workplace confidence.',
  },
  {
    number: '03',
    title: 'Kolawadi, Pune Accessibility',
    detail:
      'Conveniently located at Shreenath Complex, 2nd Floor on Kesnand–Kolawadi Road with morning, afternoon, evening, and weekend batches.',
  },
  {
    number: '04',
    title: 'Career & Business Opportunities',
    detail:
      'From MS-CIT certification readiness to pricing bridal Aari, Makeup, and Mehendi orders, training stays anchored in real income pathways.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-16">
      {/* Header & Mission */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-4">
            <InstituteLogo size={76} />
            <div className="space-y-0.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
                About the Institute
              </span>
              <p className="text-xs font-semibold text-[#0277B5]">Learn • Skill • Grow</p>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
            {INSTITUTE_INFO.legalName}
          </h1>

          <p className="text-base text-[#283E52] leading-[1.75]">
            {INSTITUTE_INFO.description}.
          </p>

          <p className="text-sm text-[#425669] leading-relaxed">
            Located at {INSTITUTE_INFO.addressLine1}, {INSTITUTE_INFO.addressLine2}, we welcome
            women learners and students with focused practical training across Aari Work, Makeup
            Artistry, MS-CIT Digital Literacy, and Mehendi Art.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors"
            >
              Browse All Courses
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 text-sm font-medium text-[#0F2438] border border-[#C6D7E6] bg-white rounded-lg hover:bg-[#F0F6FA] transition-colors"
            >
              Campus Map &amp; Visit Info
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-xl overflow-hidden border border-[#D8E4EE] bg-[#EAF2F8]">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle={INSTITUTE_INFO.titleCaseName}
              className="w-full h-72 lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="space-y-6">
        <div className="border-b border-[#D8E4EE] pb-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438]">
            How We Approach Skill Training
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white border border-[#D8E4EE] rounded-xl p-6 sm:p-7 space-y-2.5"
            >
              <p className="font-mono text-xs font-semibold text-[#C81E24]">{pillar.number}.</p>
              <h3 className="font-display text-xl font-semibold text-[#0F2438]">{pillar.title}</h3>
              <p className="text-sm text-[#425669] leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Trainers Section (3–4 Years Experienced Faculty) */}
      <section className="space-y-6">
        <div className="border-b border-[#D8E4EE] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
              Our Trainers Section
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2438]">
              Experienced Teachers with 3 to 4 Years of Teaching Excellence
            </h2>
          </div>
          <span className="text-xs font-mono text-[#0277B5]">4 Specialized Course Mentors</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="bg-white border border-[#D8E4EE] rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 bg-[#EAF2F8] border-b sm:border-b-0 sm:border-r border-[#D8E4EE]">
                <ResilientImage
                  src={trainer.imageUrl}
                  alt={trainer.imageAlt}
                  fallbackTitle={trainer.name}
                  className="w-full h-48 sm:h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#C81E24]">
                    {trainer.experienceYears}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#0F2438]">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0277B5]">{trainer.specialty}</p>
                  <p className="text-sm text-[#425669] leading-relaxed pt-1">{trainer.bio}</p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(trainer.courseSlug)}
                    className="text-xs font-semibold text-[#0277B5] hover:underline"
                  >
                    Explore course modules →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certificates & Achievements */}
      <section className="bg-[#F0F6FA] border border-[#D8E4EE] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#0277B5] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#C81E24]" aria-hidden="true" />
            <span>Certificates &amp; Student Achievements</span>
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#0F2438]">
            Verified Certification &amp; Real Career Growth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATES_ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
                  {item.label}
                </span>
                <span className="font-mono text-xs font-medium text-[#0277B5]">{item.metric}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0F2438]">{item.title}</h3>
              <p className="text-sm text-[#425669] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
