import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICE_PAGE_LIST } from '../data/instituteData';
import { type ServicePageSlug } from '../utils/courseFilter';
import { InstituteLogo } from './InstituteLogo';

export type PageId =
  | 'home'
  | 'about'
  | 'courses'
  | 'programs'
  | 'admissions'
  | 'gallery'
  | 'contact'
  | ServicePageSlug;

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const SERVICE_SLUGS = new Set<PageId>(SERVICE_PAGE_LIST.map((s) => s.slug));

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesMenuOpen]);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setServicesMenuOpen(false);
  };

  const isServicesSectionActive =
    activePage === 'programs' || SERVICE_SLUGS.has(activePage);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D8E4EE]">
      {/* Subtle Sky Blue & Crimson Red top accent rule matching company logo */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="w-2/3 bg-[#0095DA]" />
        <div className="w-1/3 bg-[#E31E24]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0277B5] rounded-md"
        >
          <InstituteLogo size={34} />
          <span className="font-display text-lg font-semibold tracking-tight text-[#0F2438] whitespace-nowrap shrink-0">
            NS Institute
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0277B5] ${
              activePage === 'home'
                ? 'text-[#0277B5] border-[#0095DA]'
                : 'text-[#425669] border-transparent hover:text-[#0F2438] hover:border-[#B8CFE0]'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleSelect('about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0277B5] ${
              activePage === 'about'
                ? 'text-[#0277B5] border-[#0095DA]'
                : 'text-[#425669] border-transparent hover:text-[#0F2438] hover:border-[#B8CFE0]'
            }`}
          >
            About Us
          </button>

          <button
            type="button"
            onClick={() => handleSelect('courses')}
            aria-current={activePage === 'courses' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0277B5] ${
              activePage === 'courses'
                ? 'text-[#0277B5] border-[#0095DA]'
                : 'text-[#425669] border-transparent hover:text-[#0F2438] hover:border-[#B8CFE0]'
            }`}
          >
            Our Courses
          </button>

          {/* Dedicated 4 Service Pages + Training Programs Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              aria-expanded={servicesMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0277B5] ${
                isServicesSectionActive
                  ? 'text-[#0277B5] border-[#0095DA]'
                  : 'text-[#425669] border-transparent hover:text-[#0F2438] hover:border-[#B8CFE0]'
              }`}
            >
              <span>Services &amp; Programs</span>
              <ChevronDown
                className={`w-3.5 h-3.5 ${servicesMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesMenuOpen && (
              <div
                role="menu"
                aria-label="Training Services and Programs"
                className="absolute left-0 top-full mt-2 w-64 bg-white border border-[#D8E4EE] rounded-xl shadow-lg py-2 z-50"
              >
                <p className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C81E24]">
                  Skill Training Services
                </p>
                {SERVICE_PAGE_LIST.map((service) => {
                  const isSelected = activePage === service.slug;
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelect(service.slug)}
                      className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition-colors ${
                        isSelected
                          ? 'bg-[#EAF6FC] text-[#0277B5] font-semibold'
                          : 'text-[#0F2438] hover:bg-[#F3F8FC]'
                      }`}
                    >
                      <span>{service.title}</span>
                      <span className="text-[11px] font-mono text-[#5B7083]">{service.code}</span>
                    </button>
                  );
                })}
                <div className="my-1.5 border-t border-[#E6EEF5]" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelect('programs')}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors ${
                    activePage === 'programs'
                      ? 'bg-[#EAF6FC] text-[#0277B5] font-semibold'
                      : 'text-[#425669] hover:bg-[#F3F8FC] hover:text-[#0F2438]'
                  }`}
                >
                  All Training Programs
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelect('gallery')}
            aria-current={activePage === 'gallery' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0277B5] ${
              activePage === 'gallery'
                ? 'text-[#0277B5] border-[#0095DA]'
                : 'text-[#425669] border-transparent hover:text-[#0F2438] hover:border-[#B8CFE0]'
            }`}
          >
            Gallery
          </button>

          <button
            type="button"
            onClick={() => handleSelect('contact')}
            aria-current={activePage === 'contact' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0277B5] ${
              activePage === 'contact'
                ? 'text-[#0277B5] border-[#0095DA]'
                : 'text-[#425669] border-transparent hover:text-[#0F2438] hover:border-[#B8CFE0]'
            }`}
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('admissions')}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0277B5] ${
              activePage === 'admissions'
                ? 'bg-[#015D90] text-white'
                : 'bg-[#0277B5] text-white hover:bg-[#015D90]'
            }`}
          >
            Admissions
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8E4EE] text-[#0F2438] hover:bg-[#EAF6FC] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-[#D8E4EE] px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto"
        >
          {(
            [
              ['home', 'Home'],
              ['about', 'About Us'],
              ['courses', 'Our Courses'],
              ['programs', 'Training Programs'],
              ['gallery', 'Gallery'],
              ['contact', 'Contact Us'],
              ['admissions', 'Admissions / Registration'],
            ] as [PageId, string][]
          ).map(([id, label]) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EAF6FC] text-[#0277B5]'
                    : 'text-[#283E52] hover:bg-[#F3F8FC]'
                }`}
              >
                {label}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-[#E6EEF5] space-y-1">
            <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C81E24]">
              Training Service Pages
            </p>
            {SERVICE_PAGE_LIST.map((service) => {
              const isActive = activePage === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => handleSelect(service.slug)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EAF6FC] text-[#0277B5]'
                      : 'text-[#283E52] hover:bg-[#F3F8FC]'
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
