import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar, type PageId } from './components/Navbar';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { AuthProvider } from './context/AuthContext';
import { INSTITUTE_INFO, SERVICE_PAGES } from './data/instituteData';
import { AboutPage } from './pages/AboutPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { CoursesPage } from './pages/CoursesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ServicePage } from './pages/ServicePage';
import { type ServicePageSlug } from './utils/courseFilter';

const SERVICE_SLUGS = new Set<ServicePageSlug>([
  'aari-work',
  'makeup-training',
  'mscit-training',
  'mehendi-art',
]);

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'courses',
  'programs',
  'admissions',
  'gallery',
  'contact',
  'aari-work',
  'makeup-training',
  'mscit-training',
  'mehendi-art',
]);

const PAGE_TITLES: Record<PageId, string> = {
  home: `${INSTITUTE_INFO.titleCaseName} | Pune`,
  about: `About Us & Trainers | ${INSTITUTE_INFO.titleCaseName}`,
  courses: `Our Courses | ${INSTITUTE_INFO.titleCaseName}`,
  programs: `Training Programs | ${INSTITUTE_INFO.titleCaseName}`,
  admissions: `Admissions & Registration | ${INSTITUTE_INFO.titleCaseName}`,
  gallery: `Photo & Video Gallery | ${INSTITUTE_INFO.titleCaseName}`,
  contact: `Contact Us & Campus Map | ${INSTITUTE_INFO.titleCaseName}`,
  'aari-work': `${SERVICE_PAGES['aari-work'].title} | ${INSTITUTE_INFO.titleCaseName}`,
  'makeup-training': `${SERVICE_PAGES['makeup-training'].title} | ${INSTITUTE_INFO.titleCaseName}`,
  'mscit-training': `${SERVICE_PAGES['mscit-training'].title} | ${INSTITUTE_INFO.titleCaseName}`,
  'mehendi-art': `${SERVICE_PAGES['mehendi-art'].title} | ${INSTITUTE_INFO.titleCaseName}`,
};

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readPageFromHash());
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readPageFromHash());
    };
    const onQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.home;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${window.location.pathname}`);
  }, [activePage]);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleApplyCourse = (courseId: string) => {
    setPreselectedCourseId(courseId);
    navigate('admissions');
  };

  const isServicePage = SERVICE_SLUGS.has(activePage as ServicePageSlug);

  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-[#F7FAFD] text-[#0F2438]">
          {mapsQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Navbar activePage={activePage} onNavigate={navigate} />

          <main className="flex-1">
            {activePage === 'home' && (
              <HomePage onNavigate={navigate} onApplyCourse={handleApplyCourse} />
            )}
            {activePage === 'about' && <AboutPage onNavigate={navigate} />}
            {activePage === 'courses' && (
              <CoursesPage
                onApplyCourse={handleApplyCourse}
                onOpenService={(slug) => navigate(slug)}
              />
            )}
            {activePage === 'programs' && <ProgramsPage onNavigate={navigate} />}
            {activePage === 'admissions' && (
              <AdmissionsPage preselectedCourseId={preselectedCourseId} />
            )}
            {activePage === 'gallery' && <GalleryPage />}
            {activePage === 'contact' && <ContactPage />}
            {isServicePage && (
              <ServicePage
                slug={activePage as ServicePageSlug}
                onNavigate={navigate}
                onApplyCourse={handleApplyCourse}
              />
            )}
          </main>

          <Footer onNavigate={navigate} />
          <WhatsAppFloatingButton />
        </div>
      </AuthProvider>
    </ErrorBoundary>
  );
}
