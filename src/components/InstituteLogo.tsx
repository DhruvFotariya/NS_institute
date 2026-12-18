interface InstituteLogoProps {
  size?: number;
  className?: string;
}

export const INSTITUTE_LOGO_SRC = '/assets/aistudio/ns_logo_-_punecapital2024_66eff6bf.jpeg';

export function InstituteLogo({ size = 40, className = '' }: InstituteLogoProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-lg bg-white border border-[#D8E4EE] overflow-hidden shrink-0 ${className}`}
    >
      <img
        src={INSTITUTE_LOGO_SRC}
        alt="NS Institute of Skill Development Pvt. Ltd. official logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain p-0.5"
      />
    </span>
  );
}
