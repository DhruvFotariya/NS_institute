import { ExternalLink, MessageCircle } from 'lucide-react';
import { INSTITUTE_INFO, SERVICE_PAGE_LIST, SOCIAL_LINKS } from '../data/instituteData';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import { InstituteLogo } from './InstituteLogo';
import { type PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    INSTITUTE_INFO.whatsappNumber,
    'Hello NS Institute, I want details about admissions and courses.'
  );

  return (
    <footer className="border-t border-[#D8E4EE] bg-[#F0F6FA] text-[#283E52] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="sm:col-span-2 lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3.5">
            <InstituteLogo size={54} />
            <div>
              <p className="font-display text-base font-semibold text-[#0F2438]">
                {INSTITUTE_INFO.titleCaseName}
              </p>
              <p className="text-xs font-medium tracking-wide text-[#0277B5] flex items-center gap-1.5">
                <span>Learn</span>
                <span className="text-[#E31E24]" aria-hidden="true">•</span>
                <span>Skill</span>
                <span className="text-[#E31E24]" aria-hidden="true">•</span>
                <span>Grow</span>
              </p>
            </div>
          </div>
          <p className="text-sm text-[#425669] leading-relaxed max-w-md">
            {INSTITUTE_INFO.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0277B5] bg-white border border-[#D8E4EE] rounded-md hover:bg-[#EAF6FC] transition-colors whitespace-nowrap"
              >
                <span>{social.label}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <p className="text-sm font-semibold text-[#0F2438]">Explore Institute</p>
          <ul className="space-y-2 text-sm">
            {(
              [
                ['home', 'Home'],
                ['about', 'About Us'],
                ['courses', 'Our Courses'],
                ['programs', 'Training Programs'],
                ['admissions', 'Admissions'],
                ['gallery', 'Photo & Video Gallery'],
                ['contact', 'Contact Us'],
              ] as [PageId, string][]
            ).map(([id, label]) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onNavigate(id)}
                  className="text-[#425669] hover:text-[#0277B5] transition-colors text-left"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <p className="text-sm font-semibold text-[#0F2438]">Training Services</p>
          <ul className="space-y-2 text-sm">
            {SERVICE_PAGE_LIST.map((service) => (
              <li key={service.slug}>
                <button
                  type="button"
                  onClick={() => onNavigate(service.slug)}
                  className="text-[#425669] hover:text-[#0277B5] transition-colors text-left"
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <p className="text-sm font-semibold text-[#0F2438]">Pune Campus Desk</p>
          <div className="text-sm text-[#425669] space-y-1.5">
            <p>{INSTITUTE_INFO.addressLine1}</p>
            <p>{INSTITUTE_INFO.addressLine2}</p>
            <p className="pt-1 font-mono text-xs text-[#283E52]">{INSTITUTE_INFO.hours}</p>
            <p className="font-mono text-xs text-[#283E52]">
              WhatsApp: {INSTITUTE_INFO.phone}
            </p>
            <p className="font-mono text-xs text-[#283E52]">
              Email: {INSTITUTE_INFO.email}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#0277B5] hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Chat on WhatsApp Now
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#D8E4EE] bg-[#E6EFF6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 pb-16 sm:pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#425669]">
          <p>© {new Date().getFullYear()} {INSTITUTE_INFO.legalName} All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#0095DA]" aria-hidden="true" />
            <span className="inline-block w-2 h-2 rounded-full bg-[#E31E24]" aria-hidden="true" />
            <span>Kolawadi, Pune · Vocational &amp; Skill Education</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
