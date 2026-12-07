export interface Programme {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  intendedParticipants: string;
  objectives: string[];
  outcomes: string[];
  coreTopics: string[];
  deliveryFormats: string[];
  duration: null;
  schedule: null;
  fees: null;
  applicationStatus: 'unconfirmed' | 'open' | 'closed';
  relatedServices: string[];
}
export const programmes: Programme[] = [
  {
    id: '01',
    slug: 'business-growth-accelerator',
    title: 'JASEL Business Growth Accelerator',
    shortDescription:
      'Explore a structured approach to the next stage of your business.',
    intendedParticipants:
      'Business owners and SMEs looking to develop their growth direction.',
    objectives: [
      'Clarify business priorities',
      'Connect strategy with practical action',
    ],
    outcomes: [
      'A clearer set of growth priorities',
      'A framework for reviewing progress',
    ],
    coreTopics: [
      'Business strategy',
      'Operational improvement',
      'Growth planning',
    ],
    relatedServices: ['business-consulting', 'sales-growth'],
  },
  {
    id: '02',
    slug: 'startup-to-success',
    title: 'JASEL Startup to Success',
    shortDescription: 'Develop the foundations of an emerging enterprise.',
    intendedParticipants:
      'Aspiring entrepreneurs and founders preparing or developing a startup.',
    objectives: ['Shape a business idea', 'Build practical startup readiness'],
    outcomes: [
      'A structured approach to business planning',
      'Clearer next steps for startup preparation',
    ],
    coreTopics: ['Business ideas', 'Customer needs', 'Business planning'],
    relatedServices: ['entrepreneurship-development', 'coaching-mentorship'],
  },
  {
    id: '03',
    slug: 'social-media-to-sales',
    title: 'JASEL Social Media to Sales Academy',
    shortDescription:
      'Connect online communication with your commercial objectives.',
    intendedParticipants:
      'Entrepreneurs and business teams developing their digital marketing approach.',
    objectives: [
      'Clarify audience and brand messaging',
      'Plan content around business goals',
    ],
    outcomes: [
      'A clearer content direction',
      'An understanding of sales-oriented marketing',
    ],
    coreTopics: [
      'Brand positioning',
      'Social media content',
      'Customer enquiries',
    ],
    relatedServices: ['digital-marketing', 'sales-growth'],
  },
  {
    id: '04',
    slug: 'young-entrepreneurs',
    title: 'JASEL Young Entrepreneurs Programme',
    shortDescription:
      'Build entrepreneurial thinking and practical business confidence.',
    intendedParticipants:
      'Young people and youth groups exploring enterprise development.',
    objectives: [
      'Explore entrepreneurship',
      'Develop business planning skills',
    ],
    outcomes: [
      'A clearer business idea',
      'Practical priorities for further development',
    ],
    coreTopics: [
      'Entrepreneurial thinking',
      'Business ideas',
      'Planning and communication',
    ],
    relatedServices: ['entrepreneurship-development', 'coaching-mentorship'],
  },
  {
    id: '05',
    slug: 'corporate-growth-leadership',
    title: 'JASEL Corporate Growth and Leadership',
    shortDescription:
      'Bring leadership development and organizational growth into focus.',
    intendedParticipants:
      'Organizations and teams exploring leadership and capacity development.',
    objectives: [
      'Identify leadership priorities',
      'Connect team development with organizational goals',
    ],
    outcomes: [
      'Shared development priorities',
      'A practical direction for team learning',
    ],
    coreTopics: ['Leadership', 'Team capability', 'Organizational growth'],
    relatedServices: ['corporate-training', 'business-consulting'],
  },
].map((item) => ({
  ...item,
  deliveryFormats: ['Discuss the appropriate delivery format with JASEL'],
  duration: null,
  schedule: null,
  fees: null,
  applicationStatus: 'unconfirmed' as const,
}));
export const findProgramme = (slug: string) =>
  programmes.find((programme) => programme.slug === slug);
