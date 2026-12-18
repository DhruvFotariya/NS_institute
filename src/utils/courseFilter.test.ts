import test from 'node:test';
import assert from 'node:assert/strict';
import { filterCourses, type CourseItem } from './courseFilter';

const SAMPLE_COURSES: CourseItem[] = [
  {
    id: 'aari-work-training',
    code: 'NSA-101',
    title: 'Aari Work Training',
    category: 'Creative & Vocational',
    duration: '12 Weeks',
    practicalHours: '120 Lab Hours',
    level: 'Beginner Friendly',
    nextIntake: 'January 2027',
    scheduleSummary: 'Mon - Fri · 2 hrs/day',
    summary: 'Basic Aari work, hand embroidery, blouse designing, and advanced traditional motifs.',
    outcomes: ['Basic Aari Work', 'Blouse Designing', 'Advanced Aari Work Designs'],
    imageUrl: '/src/assets/images/service_aari_embroidery_1797594092097.jpg',
    imageAlt: 'Aari embroidery class',
    serviceSlug: 'aari-work',
  },
  {
    id: 'mscit-training',
    code: 'NSD-101',
    title: 'MS-CIT Training',
    category: 'Digital & IT',
    duration: '12 Weeks',
    practicalHours: '110 Lab Hours',
    level: 'Foundation',
    nextIntake: 'January 2027',
    scheduleSummary: 'Mon - Fri · 2 hrs/day',
    summary: 'Computer fundamentals, MS Word, MS Excel, MS PowerPoint, Internet, and digital literacy.',
    outcomes: ['Computer Fundamentals', 'MS Excel', 'Digital Literacy'],
    imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
    imageAlt: 'MS-CIT computer classroom',
    serviceSlug: 'mscit-training',
  },
];

test('filterCourses filters by category and search query', () => {
  assert.equal(filterCourses(SAMPLE_COURSES, 'All', '').length, 2);
  assert.equal(filterCourses(SAMPLE_COURSES, 'Creative & Vocational', '').length, 1);
  assert.equal(filterCourses(SAMPLE_COURSES, 'All', 'excel').length, 1);
  assert.equal(filterCourses(SAMPLE_COURSES, 'Digital & IT', 'blouse').length, 0);
});
