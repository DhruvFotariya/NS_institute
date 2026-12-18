export type CourseCategory =
  | 'All'
  | 'Creative & Vocational'
  | 'Beauty & Art'
  | 'Digital & IT'
  | 'Career & Trades';

export type ServicePageSlug =
  | 'aari-work'
  | 'makeup-training'
  | 'mscit-training'
  | 'mehendi-art';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<CourseCategory, 'All'>;
  duration: string;
  practicalHours: string;
  level: string;
  nextIntake: string;
  scheduleSummary: string;
  summary: string;
  outcomes: string[];
  imageUrl: string;
  imageAlt: string;
  serviceSlug?: ServicePageSlug;
}

export function filterCourses(
  courses: readonly CourseItem[],
  category: CourseCategory,
  searchQuery: string
): CourseItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesCategory = category === 'All' || course.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      course.title,
      course.code,
      course.category,
      course.summary,
      ...course.outcomes,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
