export interface Service {
  id: string;
  slug: string;
  title: string;
  summary: string;
  introduction: string;
  businessChallenges: string[];
  solutions: string[];
  deliverables: string[];
  targetAudiences: string[];
  deliveryFormats: string[];
  expectedValue: string;
  relatedProgrammes: string[];
  faqs: { question: string; answer: string }[];
}
export const services: Service[] = [
  {
    id: '01',
    slug: 'business-consulting',
    title: 'Business Consulting and Advisory',
    summary:
      'Clarity for your decisions. A practical direction for your business.',
    introduction:
      'Explore business assessment, strategic planning and operational improvement through advisory support shaped around your organization.',
    businessChallenges: [
      'Unclear business priorities',
      'Operational bottlenecks',
      'Decisions without a structured plan',
    ],
    solutions: [
      'Business assessment',
      'Strategic planning',
      'Operational improvement and advisory support',
    ],
    deliverables: [
      'An agreed assessment of business priorities',
      'A strategic action plan',
      'Recommendations for operational improvement',
    ],
    targetAudiences: ['SMEs', 'Established companies', 'Entrepreneurs'],
    deliveryFormats: ['Private advisory sessions', 'Organizational workshops'],
    expectedValue:
      'A clearer basis for business decisions and practical priorities for implementation.',
    relatedProgrammes: ['business-growth-accelerator'],
    faqs: [
      {
        question: 'Where does an engagement start?',
        answer:
          'Start with a consultation request describing your business and the decisions you need to make. Scope and deliverables are agreed before work begins.',
      },
    ],
  },
  {
    id: '02',
    slug: 'coaching-mentorship',
    title: 'Business Coaching and Mentorship',
    summary:
      'Support to think clearly, build confidence and take the next step.',
    introduction:
      'One-to-one guidance and group mentorship for entrepreneurial development, professional growth and practical business decisions.',
    businessChallenges: [
      'Working through decisions alone',
      'Turning goals into action',
      'Developing leadership habits',
    ],
    solutions: [
      'Individual business coaching',
      'Group mentorship',
      'Goal-setting and progress review',
    ],
    deliverables: [
      'Agreed development goals',
      'Practical actions between sessions',
      'A framework for reviewing progress',
    ],
    targetAudiences: [
      'Entrepreneurs',
      'Business owners',
      'Women-led enterprises',
    ],
    deliveryFormats: [
      'Private coaching',
      'Group mentorship',
      'Online sessions',
    ],
    expectedValue:
      'Greater clarity and a practical approach to your personal and business development.',
    relatedProgrammes: ['young-entrepreneurs', 'startup-to-success'],
    faqs: [
      {
        question: 'Can I enquire about individual coaching?',
        answer:
          'Yes. Tell us your priorities in a consultation request and select private coaching as your preferred format.',
      },
    ],
  },
  {
    id: '03',
    slug: 'digital-marketing',
    title: 'Digital Marketing and Branding',
    summary: 'Connect your brand, your audience and your sales goals.',
    introduction:
      'Bring structure to brand positioning, digital marketing strategy, content planning and online visibility, with a focus on supporting sales.',
    businessChallenges: [
      'Inconsistent brand communication',
      'Content without a clear objective',
      'Difficulty connecting visibility to enquiries',
    ],
    solutions: [
      'Brand positioning',
      'Digital marketing strategy',
      'Content planning and sales-oriented communication',
    ],
    deliverables: [
      'Brand and audience priorities',
      'A digital marketing direction',
      'A content planning framework',
    ],
    targetAudiences: ['Startups', 'SMEs', 'Established companies'],
    deliveryFormats: ['Advisory sessions', 'Workshops', 'Online classes'],
    expectedValue:
      'A more consistent message and a clearer connection between marketing activity and business goals.',
    relatedProgrammes: ['social-media-to-sales'],
    faqs: [
      {
        question: 'Are sales results guaranteed?',
        answer:
          'No. Outcomes depend on your market, offer and implementation. Specific objectives and the scope of support are agreed together.',
      },
    ],
  },
  {
    id: '04',
    slug: 'entrepreneurship-development',
    title: 'Entrepreneurship Development',
    summary:
      'Build the foundations to turn a business idea into a working enterprise.',
    introduction:
      'Support for business idea development, startup preparation, business planning and enterprise-building skills.',
    businessChallenges: [
      'An idea without a clear business model',
      'Limited startup preparation',
      'Uncertainty about customer needs',
    ],
    solutions: [
      'Business idea development',
      'Startup preparation',
      'Practical business planning',
    ],
    deliverables: [
      'A structured business idea',
      'A business planning framework',
      'Priorities for startup preparation',
    ],
    targetAudiences: [
      'Startups',
      'Youth groups',
      'Women-led enterprises',
      'Universities',
    ],
    deliveryFormats: ['Workshops', 'Group mentorship', 'Online classes'],
    expectedValue:
      'A clearer understanding of the foundations and practical steps needed to develop an enterprise.',
    relatedProgrammes: ['startup-to-success', 'young-entrepreneurs'],
    faqs: [
      {
        question: 'Do I need an established business?',
        answer:
          'No. You can enquire at the idea stage. Describe where you are so the discussion can focus on the right starting point.',
      },
    ],
  },
  {
    id: '05',
    slug: 'corporate-training',
    title: 'Corporate Training and Capacity Building',
    summary: 'Strengthen the capabilities behind your organization’s work.',
    introduction:
      'Organizational training, workplace skill development and professional capacity building aligned with team needs.',
    businessChallenges: [
      'Gaps in team capability',
      'Changing workplace responsibilities',
      'Learning that needs practical application',
    ],
    solutions: [
      'Training needs discussion',
      'Workplace skills development',
      'Organization-focused capacity building',
    ],
    deliverables: [
      'Agreed learning priorities',
      'A proposed training approach',
      'Practical activities linked to workplace needs',
    ],
    targetAudiences: [
      'Established companies',
      'NGOs',
      'Educational institutions',
    ],
    deliveryFormats: [
      'Corporate training',
      'In-person workshops',
      'Online classes',
    ],
    expectedValue:
      'A shared learning direction and practical support for professional development across your team.',
    relatedProgrammes: ['corporate-growth-leadership'],
    faqs: [
      {
        question: 'Can training be tailored to a team?',
        answer:
          'Use the consultation form to describe your organization, participants and learning needs. Delivery arrangements are confirmed after discussion.',
      },
    ],
  },
  {
    id: '06',
    slug: 'sales-growth',
    title: 'Sales and Business Growth Solutions',
    summary: 'Give your commercial activity a focused direction.',
    introduction:
      'Sales improvement, business development and customer acquisition strategy for businesses looking to strengthen their growth approach.',
    businessChallenges: [
      'Inconsistent customer acquisition',
      'Sales activity without clear priorities',
      'Difficulty identifying the next growth opportunity',
    ],
    solutions: [
      'Sales process review',
      'Customer acquisition strategy',
      'Business development planning',
    ],
    deliverables: [
      'Sales and growth priorities',
      'Customer acquisition recommendations',
      'A practical business development plan',
    ],
    targetAudiences: ['SMEs', 'Entrepreneurs', 'Established companies'],
    deliveryFormats: [
      'Advisory sessions',
      'Private coaching',
      'Corporate workshops',
    ],
    expectedValue:
      'A more deliberate approach to reaching customers and developing commercial opportunities.',
    relatedProgrammes: ['business-growth-accelerator', 'social-media-to-sales'],
    faqs: [
      {
        question: 'What should I prepare for the first discussion?',
        answer:
          'A short description of your offer, customers and main sales challenge is a useful starting point. Avoid sending confidential financial information through the enquiry form.',
      },
    ],
  },
];
export const findService = (slug: string) =>
  services.find((service) => service.slug === slug);
