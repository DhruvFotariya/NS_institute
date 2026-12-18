import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { COURSES } from '../data/instituteData';
import {
  filterCourses,
  type CourseCategory,
  type ServicePageSlug,
} from '../utils/courseFilter';

interface CoursesPageProps {
  onApplyCourse: (courseId: string) => void;
  onOpenService: (slug: ServicePageSlug) => void;
}

const CATEGORIES: CourseCategory[] = [
  'All',
  'Creative & Vocational',
  'Beauty & Art',
  'Digital & IT',
  'Career & Trades',
];

export function CoursesPage({ onApplyCourse, onOpenService }: CoursesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(
    () => filterCourses(COURSES, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
          Vocational &amp; Career Curriculum
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
          Our Courses
        </h1>
        <p className="text-base text-[#425669] leading-relaxed">
          Practical and career-oriented courses designed for women and students to develop real
          skills, confidence, and independent employment or business opportunities.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D8E4EE]">
        <div
          role="group"
          aria-label="Filter courses by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAF2F8] rounded-lg self-start"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0277B5] text-white'
                    : 'text-[#425669] hover:text-[#0F2438] hover:bg-white/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-80">
          <label htmlFor="course-search" className="sr-only">
            Search courses by title or skill
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#5B7083] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="course-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Aari, Makeup, MS-CIT, Mehendi..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] placeholder:text-[#708599] focus:outline-none focus:border-[#0277B5]"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-[#5B7083] font-mono tabular-nums">
        Showing {filtered.length} of {COURSES.length} courses
      </p>

      {/* Course Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-10 text-center space-y-4">
          <p className="font-display text-xl font-semibold text-[#0F2438]">
            No matching courses found
          </p>
          <p className="text-sm text-[#425669]">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="bg-white border border-[#D8E4EE] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#EAF2F8] border-b border-[#D8E4EE] overflow-hidden">
                  <ResilientImage
                    src={course.imageUrl}
                    alt={course.imageAlt}
                    fallbackTitle={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#0277B5] font-mono tabular-nums">
                    <span>{course.code}</span>
                    <span aria-hidden="true" className="text-[#E31E24]">·</span>
                    <span>{course.category}</span>
                    <span aria-hidden="true" className="text-[#E31E24]">·</span>
                    <span>{course.duration}</span>
                    <span aria-hidden="true" className="text-[#E31E24]">·</span>
                    <span>{course.practicalHours}</span>
                  </div>

                  <h2 className="font-display text-xl font-semibold text-[#0F2438]">
                    {course.title}
                  </h2>

                  <p className="text-sm text-[#425669] leading-relaxed">{course.summary}</p>

                  <div className="space-y-1.5 pt-2">
                    <p className="text-xs font-semibold text-[#0F2438]">Key Practical Skills</p>
                    <ul className="space-y-1 text-sm text-[#283E52]">
                      {course.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#E31E24] font-mono text-xs mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F7FAFD] border-t border-[#D8E4EE] flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#425669] space-y-0.5">
                  <p className="font-medium text-[#0F2438]">{course.scheduleSummary}</p>
                  <p>
                    {course.level} · Next intake: {course.nextIntake}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {course.serviceSlug && (
                    <button
                      type="button"
                      onClick={() => onOpenService(course.serviceSlug!)}
                      className="px-3.5 py-2 text-xs font-medium text-[#0277B5] border border-[#C6D7E6] bg-white rounded-lg hover:bg-[#EAF6FC] transition-colors whitespace-nowrap"
                    >
                      Course Details
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onApplyCourse(course.id)}
                    className="px-4 py-2 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap"
                  >
                    Apply for Course
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
