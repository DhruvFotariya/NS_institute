import { type CourseItem, type ServicePageSlug } from '../utils/courseFilter';

export const INSTITUTE_INFO = {
  shortName: 'NS Institute',
  legalName: 'NS INSTITUTE OF SKILL DEVELOPMENT PVT. LTD.',
  titleCaseName: 'NS Institute of Skill Development Pvt. Ltd.',
  tagline: 'Learn · Skill · Grow',
  description:
    'NS Institute of Skill Development Pvt. Ltd. is a professional skill development and training institute dedicated to empowering individuals through quality education, practical training, and career-oriented skill development. Our aim is to enhance knowledge, develop practical skills, build confidence, and create better career opportunities for students and individuals',
  homeWelcome: {
    heading: 'Welcome to NS Institute of Skill Development Pvt. Ltd.',
    motto: ['Learn', 'Skill', 'Grow'] as const,
    lead:
      'We are dedicated to providing quality skill development and professional training for women and students. Our institute offers practical and career-oriented courses to help individuals develop new skills, become self-reliant and create better employment and business opportunities.',
    explore:
      'Explore our courses, experienced trainers, practical training, student achievements and admission details.',
    closing: 'Join us to learn new skills and build a brighter future.',
  },
  addressLine1: 'Shreenath Complex, 2nd Floor, Kesnand–Kolawadi Road',
  addressLine2: 'Kakashree Park, Kolawadi, Pune – 412110, Maharashtra, India',
  fullAddress:
    'NS Institute of Skill Development Pvt. Ltd., Shreenath Complex, 2nd Floor, Kesnand–Kolawadi Road, Kakashree Park, Kolawadi, Pune – 412110, Maharashtra, India.',
  shortCampusLabel: 'Shreenath Complex, Kolawadi, Pune – 412110',
  whatsappNumber: '7776018484',
  phone: '+91 77760 18484',
  admissionsPhone: '+91 77760 18484',
  email: 'nsinstitute2026@gmail.com',
  hours: 'Monday – Saturday · 8:30 AM – 7:30 PM',
  registrationNote: 'Professional Skill Development & Vocational Training Institute',
} as const;

export const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+91 77760 18484',
    href: 'https://wa.me/917776018484?text=Hello%20NS%20Institute%20of%20Skill%20Development%2C%20I%20would%20like%20to%20enquire%20about%20courses%20and%20admissions.',
    description: 'Direct admission enquiry & batch schedule chat',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@nsinstitute_pune',
    href: 'https://www.instagram.com/',
    description: 'Student Aari work, bridal makeup & Mehendi reels',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'NS Institute Pune',
    href: 'https://www.facebook.com/',
    description: 'Batch dates, campus announcements & workshops',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'NS Institute Skill Studio',
    href: 'https://www.youtube.com/',
    description: 'Classroom practice demos & student stories',
  },
] as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_institute_campus_1797592348305.jpg',
  alt: 'Sunlight illuminating the campus facade and welcoming courtyard of NS Institute of Skill Development Pvt. Ltd. in Kolawadi, Pune',
};

export interface ServiceModuleDetail {
  title: string;
  description: string;
}

export interface ServicePageData {
  slug: ServicePageSlug;
  courseId: string;
  code: string;
  title: string;
  shortTitle: string;
  kicker: string;
  duration: string;
  practicalHours: string;
  batchOptions: string;
  nextIntake: string;
  trainerExperience: string;
  summary: string;
  audience: string;
  imageUrl: string;
  imageAlt: string;
  modules: ServiceModuleDetail[];
  benefits: string[];
  careerPathways: string[];
}

export const SERVICE_PAGES: Record<ServicePageSlug, ServicePageData> = {
  'aari-work': {
    slug: 'aari-work',
    courseId: 'aari-work-training',
    code: 'NSA-101',
    title: 'Aari Work Training',
    shortTitle: 'Aari Work Training',
    kicker: 'Fashion Craft & Embroidery Studio',
    duration: '12 Weeks',
    practicalHours: '120 Studio Hours',
    batchOptions: 'Morning · Afternoon · Weekend',
    nextIntake: 'January 12, 2027',
    trainerExperience: 'Taught by experienced Aari craft trainer with 4 years of studio & teaching experience',
    summary:
      'Master fine needlework, frame tension, bridal blouse marking, and intricate thread, bead, and zardozi detailing to launch boutique orders or independent tailoring work.',
    audience: 'Women learners, boutique aspiring designers, and creative entrepreneurs',
    imageUrl: '/src/assets/images/service_aari_embroidery_1797594092097.jpg',
    imageAlt:
      'Women learners practicing Aari work hand embroidery on wooden frames under instructor guidance',
    modules: [
      {
        title: 'Basic Aari Work',
        description:
          'Frame setup, silk thread control, chain stitch consistency, needle grip posture, and clean fabric tensioning.',
      },
      {
        title: 'Hand Embroidery',
        description:
          'French knots, satin fills, mirror work, sequin placement, and neat back-stitch finishing on cotton and silk.',
      },
      {
        title: 'Blouse Designing',
        description:
          'Neckline drafting, sleeve border balancing, back-panel motif tracing, and custom client sizing layouts.',
      },
      {
        title: 'Traditional and Modern Embroidery',
        description:
          'Classic temple borders, floral paisleys, contemporary pastel thread palettes, and minimalist festive accents.',
      },
      {
        title: 'Advanced Aari Work Designs',
        description:
          'Bridal heavy zardozi, cutdana, pearl layering, 3D floral textures, and pricing bridal custom commissions.',
      },
    ],
    benefits: [
      'Individual wooden embroidery frame guidance from day one until final bridal project.',
      'Step-by-step practice on fabric tension, pattern tracing, and blouse sleeve proportions.',
      'Guidance on material sourcing in Pune markets and fair custom order pricing.',
      'Verified NS Institute completion certificate for boutique employment or home business.',
    ],
    careerPathways: [
      'Home-based bridal blouse and ethnic wear design studio',
      'Custom embroidery specialist for neighborhood fashion boutiques',
      'Freelance festive and trousseau order fulfillment',
    ],
  },
  'makeup-training': {
    slug: 'makeup-training',
    courseId: 'makeup-training',
    code: 'NSB-201',
    title: 'Makeup Training',
    shortTitle: 'Makeup Training',
    kicker: 'Beauty & Bridal Artistry Academy',
    duration: '12 Weeks',
    practicalHours: '130 Studio Hours',
    batchOptions: 'Morning · Afternoon · Evening',
    nextIntake: 'January 15, 2027',
    trainerExperience: 'Guided by certified beauty educator with 3 to 4 years of bridal & salon training experience',
    summary:
      'Learn hygienic skin prep, undertone matching, bridal and occasion makeup, and structured hair styling on live studio models with calm step-by-step demonstrations.',
    audience: 'Aspiring makeup artists, salon professionals, and self-employed beauty creators',
    imageUrl: '/src/assets/images/service_makeup_studio_1797594094222.jpg',
    imageAlt:
      'Instructor demonstrating bridal makeup and brush technique at illuminated studio vanity mirrors',
    modules: [
      {
        title: 'Basic Makeup',
        description:
          'Brush anatomy, undertone identification, natural everyday base blending, brow shaping, and product hygiene.',
      },
      {
        title: 'Bridal Makeup',
        description:
          'Long-wear HD & traditional bridal looks, eye sculpting, waterproof setting, and jewelry/dupatta coordination.',
      },
      {
        title: 'Party Makeup',
        description:
          'Soft glam evening looks, shimmer placement, lip contouring, and balanced lighting-ready finishes.',
      },
      {
        title: 'Engagement Makeup',
        description:
          'Fresh radiant pastel-toned looks tailored for daytime and indoor photography ceremonies.',
      },
      {
        title: 'Hair Styling',
        description:
          'Clean blowouts, bridal buns, braided textures, floral pinning, and heat-protection prep.',
      },
      {
        title: 'Skin Preparation',
        description:
          'Skin type assessment, cleansing, hydration layering, primer selection, and color correction before foundation.',
      },
    ],
    benefits: [
      'Hands-on vanity station practice covering Indian skin tones and humid-weather longevity.',
      'Strict tool sanitization habits, brush knowledge, and affordable starter kit planning.',
      'Live demonstration of complete bridal, engagement, party, and hair styling looks.',
      'Portfolio support and client consultation training to start accepting paid bookings.',
    ],
    careerPathways: [
      'Certified bridal and occasion makeup artist',
      'Lead beauty & hair stylist at neighborhood salons',
      'Independent freelance booking business with client portfolio',
    ],
  },
  'mscit-training': {
    slug: 'mscit-training',
    courseId: 'mscit-training',
    code: 'NSD-101',
    title: 'MS-CIT Training',
    shortTitle: 'MS-CIT Training',
    kicker: 'Certified Computer & Digital Literacy Lab',
    duration: '12 Weeks',
    practicalHours: '110 Lab Hours',
    batchOptions: 'Morning · Afternoon · Evening · Weekend',
    nextIntake: 'January 12, 2027',
    trainerExperience: 'Led by dedicated IT instructor with 4 years of MS-CIT & office software coaching experience',
    summary:
      'Build rock-solid digital confidence on individual lab computers—from operating systems and official Word/Excel documents to safe internet banking and workplace presentations.',
    audience: 'School & college students, job applicants, and first-time computer learners',
    imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
    imageAlt:
      'Learners practicing MS-CIT office applications on individual computers in a bright classroom',
    modules: [
      {
        title: 'Computer Fundamentals',
        description:
          'Hardware components, file & folder organization, typing speed habits, Windows settings, and printer/scanner use.',
      },
      {
        title: 'MS Word',
        description:
          'Professional letters, resumes, tables, page headers, formatting styles, and print-ready PDF exports.',
      },
      {
        title: 'MS Excel',
        description:
          'Data entry tables, essential formulas, billing sheets, sorting, filtering, and clean summary charts.',
      },
      {
        title: 'MS PowerPoint',
        description:
          'Structured slide decks, visual alignment, speaker notes, and clear classroom or office presentations.',
      },
      {
        title: 'Internet and Email',
        description:
          'Professional email etiquette, attachments, cloud drive sharing, online form filling, and safe browsing.',
      },
      {
        title: 'Digital Literacy',
        description:
          'Cyber safety, UPI/online citizen portals, password hygiene, and everyday productivity tools.',
      },
    ],
    benefits: [
      '1-to-1 desktop computer time for every student—never crowded shared screens.',
      'Simple bilingual explanations in Marathi, Hindi, and English for comfortable understanding.',
      'Practical office assignments including resumes, Excel billing sheets, and email workflows.',
      'Full readiness for MS-CIT assessments and administrative job interviews.',
    ],
    careerPathways: [
      'Office assistant, back-office executive, and data coordinator roles',
      'MS-CIT certification readiness for academic & government applications',
      'Confident digital management for personal and small business needs',
    ],
  },
  'mehendi-art': {
    slug: 'mehendi-art',
    courseId: 'mehendi-art-training',
    code: 'NSM-301',
    title: 'Mehendi Art Training',
    shortTitle: 'Mehendi Art Training',
    kicker: 'Traditional & Contemporary Henna Workshop',
    duration: '8 Weeks',
    practicalHours: '84 Workshop Hours',
    batchOptions: 'Morning · Afternoon · Weekend',
    nextIntake: 'January 19, 2027',
    trainerExperience: 'Taught by creative Mehendi instructor with 3+ years of bridal henna & teaching experience',
    summary:
      'Develop steady cone pressure, crisp line spacing, and balanced palm-to-elbow composition across Arabic, traditional, modern, and bridal Mehendi styles.',
    audience: 'Students, homemakers, and creative artists seeking festive & bridal income',
    imageUrl: '/src/assets/images/service_mehendi_art_1797594094196.jpg',
    imageAlt:
      'Mehendi trainer demonstrating intricate henna art patterns on practice boards with students',
    modules: [
      {
        title: 'Basic Mehendi Designs',
        description:
          'Natural cone rolling, steady line thickness, dots, vines, paisley fills, and symmetrical borders.',
      },
      {
        title: 'Bridal Mehendi',
        description:
          'Full hand and forearm storytelling compositions, portrait/figure elements, dulha-dulhan motifs, and stain care.',
      },
      {
        title: 'Arabic Mehendi',
        description:
          'Flowing bold floral trails, shaded petals, negative-space balance, and fast festive application.',
      },
      {
        title: 'Traditional Mehendi',
        description:
          'Intricate jaali grids, peacock and lotus motifs, mandalas, and classic Indian ceremonial layouts.',
      },
      {
        title: 'Modern Mehendi Patterns',
        description:
          'Minimalist geometric cuffs, jewelry-style finger chains, bracelet bands, and contemporary aesthetic layouts.',
      },
      {
        title: 'Advanced Mehendi Designs',
        description:
          'Fine micro-detailing, custom client speed drills, festive group bookings, and portfolio photography.',
      },
    ],
    benefits: [
      'Learn organic henna paste mixing, natural dark-stain methods, and clean cone rolling.',
      'Guided progression from acrylic practice boards to neat full-hand bridal layouts.',
      'Speed-building drills for wedding sangeet and festival rush seasons.',
      'Earn independently during wedding, Teej, Karwa Chauth, and Diwali seasons.',
    ],
    careerPathways: [
      'Independent bridal and sangeet Mehendi artist',
      'Seasonal festival, wedding, and event group bookings',
      'Home workshop trainer or beauty salon collaborator',
    ],
  },
};

export const SERVICE_PAGE_LIST: ServicePageData[] = [
  SERVICE_PAGES['aari-work'],
  SERVICE_PAGES['makeup-training'],
  SERVICE_PAGES['mscit-training'],
  SERVICE_PAGES['mehendi-art'],
];

export interface TrainerProfile {
  id: string;
  name: string;
  specialty: string;
  experienceYears: string;
  courseSlug: ServicePageSlug;
  bio: string;
  imageUrl: string;
  imageAlt: string;
}

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'trainer-aari',
    name: 'Sunita Deshpande',
    specialty: 'Aari Work & Hand Embroidery Trainer',
    experienceYears: '4 Years Experience',
    courseSlug: 'aari-work',
    bio: 'Guides learners patiently through wooden frame tension, blouse motif tracing, silk thread work, and heavy bridal zardozi commissions.',
    imageUrl: '/src/assets/images/service_aari_embroidery_1797594092097.jpg',
    imageAlt: 'Aari work trainer mentoring women students on embroidery frames',
  },
  {
    id: 'trainer-makeup',
    name: 'Ananya Kulkarni',
    specialty: 'Makeup & Hair Styling Trainer',
    experienceYears: '3.5 Years Experience',
    courseSlug: 'makeup-training',
    bio: 'Specializes in hygienic skin preparation, natural and bridal looks, engagement glams, and hair styling tailored for Indian skin tones.',
    imageUrl: '/src/assets/images/service_makeup_studio_1797594094222.jpg',
    imageAlt: 'Makeup training instructor demonstrating brushwork at vanity mirrors',
  },
  {
    id: 'trainer-mscit',
    name: 'Prashant Shinde',
    specialty: 'MS-CIT & Office Computing Trainer',
    experienceYears: '4 Years Experience',
    courseSlug: 'mscit-training',
    bio: 'Helps students and beginners master Computer Fundamentals, MS Word, MS Excel, MS PowerPoint, and Digital Literacy through calm lab practice.',
    imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
    imageAlt: 'MS-CIT instructor assisting students at computer workstations',
  },
  {
    id: 'trainer-mehendi',
    name: 'Pooja Jadhav',
    specialty: 'Mehendi Art & Bridal Henna Trainer',
    experienceYears: '3 Years Experience',
    courseSlug: 'mehendi-art',
    bio: 'Trains learners in natural cone rolling, crisp Arabic florals, traditional jaali patterns, and symmetrical full-hand bridal Mehendi compositions.',
    imageUrl: '/src/assets/images/service_mehendi_art_1797594094196.jpg',
    imageAlt: 'Mehendi instructor guiding cone control and bridal patterns',
  },
];

export interface CertificateAchievementItem {
  id: string;
  label: string;
  title: string;
  metric: string;
  detail: string;
}

export const CERTIFICATES_ACHIEVEMENTS: CertificateAchievementItem[] = [
  {
    id: 'verified-certificates',
    label: 'Certification',
    title: 'Authorized Course Completion Certificate',
    metric: '100% Practical Assessment',
    detail:
      'Every student who completes classroom hours and final project evaluation receives an official NS Institute certificate for employment and self-employment.',
  },
  {
    id: 'women-entrepreneurs',
    label: 'Self-Reliance',
    title: 'Home Boutique & Freelance Launch Readiness',
    metric: '320+ Trained Learners',
    detail:
      'Graduates across Kolawadi, Kesnand, and Wagholi regularly take custom bridal blouse Aari, party makeup, and festive Mehendi bookings.',
  },
  {
    id: 'digital-careers',
    label: 'Digital Fluency',
    title: 'MS-CIT & Workplace Computer Readiness',
    metric: '1:1 Computer Lab',
    detail:
      'Students build verified fluency in Word documents, Excel reporting, email etiquette, and online portals for local office roles.',
  },
  {
    id: 'small-batches',
    label: 'Personal Care',
    title: 'Mentored Small-Cohort Excellence',
    metric: '3–4 Years Experienced Faculty',
    detail:
      'Batches are capped at 16 students so experienced trainers check every stitch, blend, formula, and cone line individually.',
  },
];

export interface StudentReviewItem {
  id: string;
  name: string;
  role: string;
  course: string;
  rating: string;
  quote: string;
}

export const STUDENT_REVIEWS: StudentReviewItem[] = [
  {
    id: 'rev-sneha',
    name: 'Sneha Patil',
    role: 'Boutique Founder, Kolawadi',
    course: 'Aari Work Training',
    rating: '5.0 / 5',
    quote:
      'I joined with zero embroidery knowledge. Our trainer checked every chain stitch calmly on the wooden frame, and within a month of finishing I began taking bridal blouse orders from home.',
  },
  {
    id: 'rev-pooja',
    name: 'Meera Pawar',
    role: 'Freelance Bridal Stylist, Wagholi',
    course: 'Makeup Training & Hair Styling',
    rating: '5.0 / 5',
    quote:
      'Learning skin preparation, undertone matching, and bridal draping on real models gave me total confidence. The batch timings worked easily around my family routine.',
  },
  {
    id: 'rev-priya',
    name: 'Priya Deshmukh',
    role: 'Office Coordinator, Pune',
    course: 'MS-CIT Training',
    rating: '4.9 / 5',
    quote:
      'Having my own computer in every class helped me overcome my fear of computers. Now I handle MS Word reports, Excel sheets, and office emails comfortably.',
  },
  {
    id: 'rev-rutuja',
    name: 'Rutuja Kale',
    role: 'Bridal Mehendi Artist, Kesnand',
    course: 'Mehendi Art Training',
    rating: '5.0 / 5',
    quote:
      'From rolling neat cones to drawing symmetrical dulha-dulhan bridal palms, the practical drills made my hand steady. I now earn well during every wedding and festival season.',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'aari-work-training',
    code: 'NSA-101',
    title: 'Aari Work Training',
    category: 'Creative & Vocational',
    duration: '12 Weeks',
    practicalHours: '120 Studio Hours',
    level: 'Beginner to Advanced',
    nextIntake: 'January 12, 2027',
    scheduleSummary: 'Mon–Fri · 2 hrs/day',
    summary:
      'Complete practical training from Basic Aari Work and Hand Embroidery to Blouse Designing and Advanced Aari Work Designs.',
    outcomes: [
      'Basic Aari Work & Hand Embroidery stitch mastery',
      'Blouse Designing, neckline framing & beadwork',
      'Traditional, Modern & Advanced Aari Work Designs',
    ],
    imageUrl: '/src/assets/images/service_aari_embroidery_1797594092097.jpg',
    imageAlt: 'Women learners practicing Aari work embroidery on wooden frames',
    serviceSlug: 'aari-work',
  },
  {
    id: 'makeup-training',
    code: 'NSB-201',
    title: 'Makeup Training',
    category: 'Beauty & Art',
    duration: '12 Weeks',
    practicalHours: '130 Studio Hours',
    level: 'Foundation to Pro',
    nextIntake: 'January 15, 2027',
    scheduleSummary: 'Mon–Fri · 2.5 hrs/day',
    summary:
      'Hands-on beauty academy covering Skin Preparation, Basic Makeup, Party, Engagement, Bridal Makeup, and Hair Styling.',
    outcomes: [
      'Skin Preparation, color correction & Basic Makeup',
      'Bridal, Party & Engagement Makeup techniques',
      'Professional Hair Styling & salon hygiene',
    ],
    imageUrl: '/src/assets/images/service_makeup_studio_1797594094222.jpg',
    imageAlt: 'Trainer demonstrating bridal makeup in a bright academy studio',
    serviceSlug: 'makeup-training',
  },
  {
    id: 'mscit-training',
    code: 'NSD-101',
    title: 'MS-CIT Training',
    category: 'Digital & IT',
    duration: '12 Weeks',
    practicalHours: '110 Lab Hours',
    level: 'Beginner Friendly',
    nextIntake: 'January 12, 2027',
    scheduleSummary: 'Mon–Fri · 2 hrs/day',
    summary:
      'Essential computer certification covering Computer Fundamentals, MS Word, MS Excel, MS PowerPoint, Internet, Email, and Digital Literacy.',
    outcomes: [
      'Computer Fundamentals & Digital Literacy fluency',
      'MS Word, MS Excel & MS PowerPoint workplace skills',
      'Internet navigation, Email & online citizen services',
    ],
    imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
    imageAlt: 'Students practicing MS-CIT software in a sunlit computer classroom',
    serviceSlug: 'mscit-training',
  },
  {
    id: 'mehendi-art-training',
    code: 'NSM-301',
    title: 'Mehendi Art Training',
    category: 'Beauty & Art',
    duration: '8 Weeks',
    practicalHours: '84 Workshop Hours',
    level: 'All Learners',
    nextIntake: 'January 19, 2027',
    scheduleSummary: 'Mon, Wed, Fri · 2 hrs/day',
    summary:
      'Learn cone control and design harmony across Basic, Arabic, Traditional, Modern, Bridal, and Advanced Mehendi Designs.',
    outcomes: [
      'Basic Mehendi Designs & steady cone pressure control',
      'Arabic, Traditional & Modern Mehendi Patterns',
      'Full Bridal & Advanced Mehendi compositions',
    ],
    imageUrl: '/src/assets/images/service_mehendi_art_1797594094196.jpg',
    imageAlt: 'Instructor guiding students on Mehendi henna pattern boards',
    serviceSlug: 'mehendi-art',
  },
  {
    id: 'office-computing-tally',
    code: 'NSD-104',
    title: 'Office Accounting & Tally Prime',
    category: 'Digital & IT',
    duration: '12 Weeks',
    practicalHours: '120 Lab Hours',
    level: 'Career Starter',
    nextIntake: 'January 25, 2027',
    scheduleSummary: 'Mon–Fri · 2 hrs/day',
    summary:
      'Practical office bookkeeping, GST invoicing, ledger reconciliation, and spreadsheet reporting for neighborhood businesses.',
    outcomes: [
      'Financial vouchers, GST returns & ledger management',
      'Business spreadsheets and monthly inventory reports',
      'Front-office billing and record organization',
    ],
    imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
    imageAlt: 'Learners working on office accounting stations',
  },
  {
    id: 'career-communication-clinic',
    code: 'NSC-301',
    title: 'Workplace Communication & Self-Reliance',
    category: 'Career & Trades',
    duration: '8 Weeks',
    practicalHours: '72 Studio Hours',
    level: 'All Learners',
    nextIntake: 'February 2, 2027',
    scheduleSummary: 'Tue–Sat · 2 hrs/day',
    summary:
      'Build spoken confidence, client greeting etiquette, small business pricing, and interview readiness in supportive cohorts.',
    outcomes: [
      'Clear spoken communication and client consultation',
      'Resume preparation and mock hiring interviews',
      'Self-employment pricing and customer care habits',
    ],
    imageUrl: '/src/assets/images/lab_craft_hospitality_1797592348472.jpg',
    imageAlt: 'Small group mentoring session in the seminar room',
  },
];

export interface TrainingProgramItem {
  id: string;
  indexLabel: string;
  title: string;
  audience: string;
  format: string;
  duration: string;
  description: string;
  highlights: string[];
}

export const TRAINING_PROGRAMS: TrainingProgramItem[] = [
  {
    id: 'women-self-reliance',
    indexLabel: '01',
    title: 'Women’s Creative & Self-Reliance Entrepreneurship Track',
    audience: 'Women learners, homemakers & aspiring boutique or beauty studio founders',
    format: 'Morning & Afternoon Practical Batches',
    duration: '12 to 24 Weeks Modular',
    description:
      'Combines Aari Work Training, Makeup Training, and Mehendi Art Training with practical client-pricing clinics so graduates can earn independently from home or studio.',
    highlights: [
      'Hands-on practice with frames, vanity stations & practice boards',
      'Portfolio building for bridal and festive bookings',
      'Supportive small-group women-friendly campus timings',
    ],
  },
  {
    id: 'student-digital-bridge',
    indexLabel: '02',
    title: 'Student MS-CIT & Office Career Bridge',
    audience: 'School & college students preparing for office and administrative jobs',
    format: '70% Practical Computer Lab · 30% Guided Theory',
    duration: '12 Weeks',
    description:
      'Provides 1-to-1 desktop practice across Computer Fundamentals, MS Word, MS Excel, MS PowerPoint, Internet, Email, and Digital Literacy alongside mock workplace tests.',
    highlights: [
      'Dedicated workstation per student during lab hours',
      'Weekly practical assignments and certification exam prep',
      'Resume & office communication workshop included',
    ],
  },
  {
    id: 'evening-weekend-upskilling',
    indexLabel: '03',
    title: 'Evening & Weekend Flexible Skill Track',
    audience: 'College students, working staff & part-time learners',
    format: 'Evening (5:30–8:00 PM) & Weekend Studio Batches',
    duration: '8 to 12 Weeks',
    description:
      'Designed around daytime academic or family schedules so learners can build practical vocational skills calmly without disrupting existing commitments.',
    highlights: [
      'Small cohorts capped at 16 learners for personal attention',
      'Step-by-step trainer feedback on every project',
      'Verified completion certificate upon assessment',
    ],
  },
  {
    id: 'bridal-festive-bootcamp',
    indexLabel: '04',
    title: 'Bridal & Festive Beauty Studio Intensive',
    audience: 'Freelance stylists combining Makeup, Hair & Bridal Mehendi',
    format: 'Combined Studio & Live Model Practice',
    duration: '16 Weeks',
    description:
      'Unites Skin Preparation, Bridal & Engagement Makeup, Hair Styling, and Bridal Mehendi into a cohesive wedding-season readiness program.',
    highlights: [
      'Complete skin-to-hair bridal look execution',
      'Client consultation, kit hygiene & booking workflow',
      'Portfolio photoshoot support at completion',
    ],
  },
];

export interface GalleryPhotoItem {
  id: string;
  title: string;
  location: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'campus-exterior',
    title: 'Kolawadi Skill Campus Courtyard',
    location: 'Shreenath Complex · 2nd Floor, Kolawadi',
    caption: 'A calm, welcoming Pune campus built for focused daily learning.',
    imageUrl: '/src/assets/images/hero_institute_campus_1797592348305.jpg',
    imageAlt: 'Exterior view of NS Institute of Skill Development Pvt. Ltd. campus in Kolawadi, Pune',
  },
  {
    id: 'aari-studio',
    title: 'Aari Work & Hand Embroidery Classroom',
    location: 'Fashion Craft Studio · Kolawadi Campus',
    caption: 'Dedicated wooden embroidery frames, silk threads, and guided blouse design practice.',
    imageUrl: '/src/assets/images/service_aari_embroidery_1797594092097.jpg',
    imageAlt: 'Learners practicing Aari embroidery on frames with instructor guidance',
  },
  {
    id: 'makeup-academy',
    title: 'Bridal & Beauty Makeup Training Studio',
    location: 'Beauty Artistry Wing · Kolawadi Campus',
    caption: 'Illuminated vanity stations for hands-on skin prep, bridal makeup, and hair styling.',
    imageUrl: '/src/assets/images/service_makeup_studio_1797594094222.jpg',
    imageAlt: 'Trainer demonstrating makeup techniques at bright studio mirrors',
  },
  {
    id: 'mehendi-workshop',
    title: 'Mehendi Art & Bridal Pattern Workshop',
    location: 'Traditional Art Studio · Kolawadi Campus',
    caption: 'Small-group practice in Arabic, traditional, modern, and bridal Mehendi designs.',
    imageUrl: '/src/assets/images/service_mehendi_art_1797594094196.jpg',
    imageAlt: 'Students practicing intricate Mehendi patterns with henna cones',
  },
  {
    id: 'mscit-lab',
    title: 'MS-CIT & Digital Literacy Computer Lab',
    location: 'IT Classroom · Kolawadi Campus',
    caption: 'Individual workstations for MS Word, Excel, PowerPoint, and internet fluency.',
    imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
    imageAlt: 'Students working on computers with mentor support in the IT lab',
  },
  {
    id: 'graduation-gathering',
    title: 'Student Achievement & Certificate Gathering',
    location: 'Seminar Hall · Kolawadi Campus',
    caption: 'Celebrating women and student graduates completing practical assessments.',
    imageUrl: '/src/assets/images/gallery_graduation_community_1797592350191.jpg',
    imageAlt: 'Graduates holding completion certificates with trainers in the seminar hall',
  },
];

export interface VideoReelScene {
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  durationSec: number;
}

export interface VideoGalleryItem {
  id: string;
  title: string;
  courseTag: string;
  trainerName: string;
  summary: string;
  totalDurationLabel: string;
  scenes: VideoReelScene[];
}

export const VIDEO_GALLERY_ITEMS: VideoGalleryItem[] = [
  {
    id: 'reel-aari-embroidery',
    title: 'Inside the Aari Work & Blouse Designing Studio',
    courseTag: 'Aari Work Training',
    trainerName: 'Sunita Deshpande (4 Yrs Exp.)',
    summary:
      'Walk through frame tightening, chain stitch rhythm, beadwork borders, and completed student bridal blouse projects.',
    totalDurationLabel: '0:24 Showcase Reel',
    scenes: [
      {
        title: '01 · Frame Tension & Needle Grip',
        caption: 'Students learn proper fabric stretching on wooden frames before pulling clean silk chain stitches.',
        imageUrl: '/src/assets/images/service_aari_embroidery_1797594092097.jpg',
        imageAlt: 'Students practicing Aari embroidery frame technique',
        durationSec: 6,
      },
      {
        title: '02 · Blouse Neckline & Motif Tracing',
        caption: 'Step-by-step tracing of balanced floral sleeves, temple borders, and pearl accents.',
        imageUrl: '/src/assets/images/lab_craft_hospitality_1797592348472.jpg',
        imageAlt: 'Students in guided craft design session',
        durationSec: 6,
      },
      {
        title: '03 · Portfolio & Certificate Assessment',
        caption: 'Final garment finishing review and certificate presentation with batch mentors.',
        imageUrl: '/src/assets/images/gallery_graduation_community_1797592350191.jpg',
        imageAlt: 'Students celebrating course certificate presentation',
        durationSec: 6,
      },
    ],
  },
  {
    id: 'reel-makeup-mehendi',
    title: 'Bridal Makeup, Hair & Mehendi Practical Highlights',
    courseTag: 'Makeup & Mehendi Art',
    trainerName: 'Ananya Kulkarni & Pooja Jadhav',
    summary:
      'See how live studio vanity demos combine with steady henna cone practice to prepare bridal beauty professionals.',
    totalDurationLabel: '0:24 Studio Tour',
    scenes: [
      {
        title: '01 · Skin Prep & Bridal Vanity Demo',
        caption: 'Live trainer demonstration on undertone balancing, setting, and hair styling.',
        imageUrl: '/src/assets/images/service_makeup_studio_1797594094222.jpg',
        imageAlt: 'Makeup trainer demonstrating bridal artistry at illuminated mirrors',
        durationSec: 6,
      },
      {
        title: '02 · Arabic & Bridal Mehendi Drills',
        caption: 'Practicing steady cone pressure, crisp borders, and traditional jaali detailing.',
        imageUrl: '/src/assets/images/service_mehendi_art_1797594094196.jpg',
        imageAlt: 'Students drawing Mehendi patterns in workshop session',
        durationSec: 6,
      },
      {
        title: '03 · Welcoming Kolawadi Learning Space',
        caption: 'Morning and afternoon practical batches at Shreenath Complex, Kolawadi.',
        imageUrl: '/src/assets/images/hero_institute_campus_1797592348305.jpg',
        imageAlt: 'NS Institute Kolawadi campus courtyard',
        durationSec: 6,
      },
    ],
  },
  {
    id: 'reel-mscit-digital',
    title: 'MS-CIT 1-to-1 Computer Lab Experience',
    courseTag: 'MS-CIT Training',
    trainerName: 'Prashant Shinde (4 Yrs Exp.)',
    summary:
      'Explore how first-time learners gain office fluency across MS Word, Excel spreadsheets, PowerPoint, and internet safety.',
    totalDurationLabel: '0:18 Lab Tour',
    scenes: [
      {
        title: '01 · Individual Workstation Practice',
        caption: 'Every student practices directly on an assigned computer with friendly bilingual guidance.',
        imageUrl: '/src/assets/images/lab_computer_training_1797592349765.jpg',
        imageAlt: 'MS-CIT students working on individual desktop workstations',
        durationSec: 6,
      },
      {
        title: '02 · Career Counseling & Batch Review',
        caption: 'Weekly progress check-ins leading up to verified certification completion.',
        imageUrl: '/src/assets/images/gallery_graduation_community_1797592350191.jpg',
        imageAlt: 'Students holding completion certificates',
        durationSec: 6,
      },
    ],
  },
];

export interface SvgTemplatePreset {
  id: string;
  title: string;
  description: string;
  aspectRatio: '1:1' | '4:3' | '16:9';
  svgMarkup: string;
}

export const SVG_TEMPLATE_PRESETS: SvgTemplatePreset[] = [
  {
    id: 'institute-crest',
    title: 'NS Institute Brand Emblem',
    description: 'Sky Blue, Crimson Red, and White layered institute crest with editable motto text.',
    aspectRatio: '1:1',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" role="img" aria-label="NS Institute Brand Emblem">
  <g id="canvas_backdrop" data-layer-name="Canvas Backdrop">
    <rect x="0" y="0" width="600" height="450" rx="16" fill="#F7FAFD" />
    <rect x="24" y="24" width="552" height="402" rx="12" fill="#FFFFFF" stroke="#D8E4EE" stroke-width="2" />
  </g>
  <g id="sky_blue_shield" data-layer-name="Sky Blue Crest Frame">
    <path d="M300 66 L390 100 V184 C390 242 350 282 300 302 C250 282 210 242 210 184 V100 Z" fill="#0095DA" />
    <path d="M300 80 L376 108 V182 C376 232 343 266 300 284 C257 266 224 232 224 182 V108 Z" fill="#FFFFFF" />
  </g>
  <g id="crimson_book_star" data-layer-name="Red Open Book &amp; Star">
    <path d="M244 196 C266 184 286 190 300 206 C314 190 334 184 356 196 V236 C334 224 314 230 300 244 C286 230 266 224 244 236 Z" fill="#E31E24" />
    <polygon points="300,104 307,122 326,122 311,133 317,151 300,140 283,151 289,133 274,122 293,122" fill="#E31E24" />
  </g>
  <g id="monogram_text" data-layer-name="NS Monogram">
    <text x="300" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#0095DA">NS</text>
  </g>
  <g id="institute_typography" data-layer-name="Institute Title Text">
    <text x="300" y="344" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#0095DA">NS INSTITUTE OF SKILL DEVELOPMENT</text>
    <text x="300" y="374" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" letter-spacing="2.5" fill="#E31E24">PVT. LTD. · LEARN • SKILL • GROW</text>
  </g>
</svg>`,
  },
  {
    id: 'completion-certificate',
    title: 'Vocational Completion Certificate',
    description: 'Sky Blue and Red bordered certificate template with editable graduate and course names.',
    aspectRatio: '4:3',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 460" role="img" aria-label="Vocational Completion Certificate">
  <g id="paper_background" data-layer-name="Certificate Paper">
    <rect x="0" y="0" width="640" height="460" fill="#F7FAFD" />
    <rect x="20" y="20" width="600" height="420" fill="#FFFFFF" stroke="#0095DA" stroke-width="3" />
    <rect x="30" y="30" width="580" height="400" fill="none" stroke="#D8E4EE" stroke-width="1.5" />
  </g>
  <g id="corner_ornaments" data-layer-name="Crimson Corner Accents">
    <path d="M30 62 L30 30 L62 30" fill="none" stroke="#E31E24" stroke-width="4" />
    <path d="M578 30 L610 30 L610 62" fill="none" stroke="#E31E24" stroke-width="4" />
    <path d="M30 398 L30 430 L62 430" fill="none" stroke="#E31E24" stroke-width="4" />
    <path d="M578 430 L610 430 L610 398" fill="none" stroke="#E31E24" stroke-width="4" />
  </g>
  <g id="header_copy" data-layer-name="Header &amp; Institute Name">
    <text x="320" y="84" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" letter-spacing="2.2" fill="#0095DA">NS INSTITUTE OF SKILL DEVELOPMENT PVT. LTD.</text>
    <text x="320" y="132" text-anchor="middle" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#0F2438">Certificate of Completion</text>
  </g>
  <g id="recipient_copy" data-layer-name="Learner &amp; Course Details">
    <text x="320" y="182" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#475D70">This certifies that</text>
    <text x="320" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#0277B5">Sneha Patil</text>
    <line x1="160" y1="240" x2="480" y2="240" stroke="#D8E4EE" stroke-width="1.5" />
    <text x="320" y="276" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#425669">has successfully completed practical skill training in</text>
    <text x="320" y="308" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#E31E24">Aari Work Training &amp; Blouse Designing</text>
  </g>
  <g id="official_seal" data-layer-name="Institute Seal &amp; Signoff">
    <circle cx="320" cy="366" r="28" fill="#0095DA" />
    <circle cx="320" cy="366" r="22" fill="none" stroke="#FFFFFF" stroke-width="2" />
    <text x="320" y="372" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#FFFFFF">NS</text>
    <text x="140" y="390" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475D70">Kolawadi, Pune</text>
    <text x="500" y="390" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475D70">Learn • Skill • Grow</text>
  </g>
</svg>`,
  },
  {
    id: 'open-house-banner',
    title: 'Admissions Open Banner',
    description: 'Clean Sky Blue, Red, and White campus notice banner with editable batch dates.',
    aspectRatio: '16:9',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Admissions Open Banner">
  <g id="banner_surface" data-layer-name="Banner Surface">
    <rect x="0" y="0" width="640" height="360" fill="#0095DA" />
    <rect x="20" y="20" width="600" height="320" rx="10" fill="#FFFFFF" />
  </g>
  <g id="architectural_stripe" data-layer-name="Brand Left Panel">
    <rect x="20" y="20" width="184" height="320" rx="10" fill="#EAF6FC" />
    <circle cx="112" cy="144" r="46" fill="#E31E24" />
    <text x="112" y="153" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#FFFFFF">NS</text>
    <text x="112" y="220" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#0277B5">LEARN • SKILL • GROW</text>
  </g>
  <g id="event_headline" data-layer-name="Batch Headline">
    <text x="232" y="96" font-family="sans-serif" font-size="12" font-weight="700" letter-spacing="1.5" fill="#E31E24">NS INSTITUTE OF SKILL DEVELOPMENT PVT. LTD.</text>
    <text x="232" y="148" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#0F2438">Admissions Open for</text>
    <text x="232" y="186" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#0277B5">Aari, Makeup, MS-CIT &amp; Mehendi</text>
  </g>
  <g id="event_details" data-layer-name="Schedule &amp; Venue">
    <text x="232" y="242" font-family="sans-serif" font-size="15" font-weight="600" fill="#0F2438">New Batches Starting Every Month · Morning &amp; Afternoon</text>
    <text x="232" y="272" font-family="sans-serif" font-size="14" fill="#475D70">Shreenath Complex, Kolawadi, Pune – 412110 · 7776018484</text>
  </g>
</svg>`,
  },
];
