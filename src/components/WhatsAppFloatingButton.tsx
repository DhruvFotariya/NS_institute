import { MessageCircle } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { buildWhatsAppUrl } from '../utils/contactLinks';

export function WhatsAppFloatingButton() {
  const href = buildWhatsAppUrl(
    INSTITUTE_INFO.whatsappNumber,
    'Hello NS Institute of Skill Development, I would like admission and course details.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with NS Institute (${INSTITUTE_INFO.phone})`}
      className="fixed bottom-4 right-4 z-40 h-11 px-4 inline-flex items-center gap-2 rounded-full bg-[#128C7E] text-white text-xs sm:text-sm font-semibold shadow-md hover:bg-[#0E7468] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0277B5] transition-colors whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>WhatsApp Enquiry</span>
    </a>
  );
}
