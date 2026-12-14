import houstonHero from '../assets/images/houston-hero.jpg';
import executiveSearchImg from '../assets/images/executive-search.jpg';
import leadershipAssessmentImg from '../assets/images/leadership-assessment.jpg';
import executiveCoachingImg from '../assets/images/executive-coaching.jpg';
import culturePerformanceImg from '../assets/images/culture-performance.jpg';
import boardAdvisoryImg from '../assets/images/board-advisory.jpg';
import partnerRobImg from '../assets/images/partner-rob.jpg';
import insight1Img from '../assets/images/insight-1.jpg';

export const IMAGES = {
  houstonHero,
  executiveSearch: executiveSearchImg,
  leadershipAssessment: leadershipAssessmentImg,
  executiveCoaching: executiveCoachingImg,
  culturePerformance: culturePerformanceImg,
  boardAdvisory: boardAdvisoryImg,
  partnerRob: partnerRobImg,
  insight1: insight1Img,
};

export const SERVICES = [
  {
    id: 'executive-search',
    badge: 'Flagship',
    title: 'Executive Search',
    subtitle: 'Culture-aligned, senior-led retained search',
    image: executiveSearchImg,
    overview:
      'Allen Austin conducts senior-led retained executive searches for C-suite and mission-critical roles. Rather than starting with a generic job description, we begin by analyzing your organization’s culture, operating environment, and performance expectations.',
    highlights: [
      'Powered by the Foresight™ search process',
      'Senior partners with real operating and P&L experience',
      '92% placement retention rate at the two-year mark',
    ],
  },
  {
    id: 'leadership-assessment',
    badge: 'VantagePoint™',
    title: 'Leadership Assessment',
    subtitle: 'Evidence-based evaluation of executive talent',
    image: leadershipAssessmentImg,
    overview:
      'Our proprietary VantagePoint™ assessment evaluates how leaders think, decide, and perform under real-world conditions. We measure 12 validated leadership attributes to ensure candidates fit within your organization’s optimal zone.',
    highlights: [
      'Measures 12 validated leadership attributes',
      'Reduces cultural, behavioral, and contextual mismatches',
      'Supports succession planning and private equity diligence',
    ],
  },
  {
    id: 'executive-coaching',
    badge: 'Advisory',
    title: 'Executive Coaching',
    subtitle: 'Outcomes-focused development for senior leaders',
    image: executiveCoachingImg,
    overview:
      'Tailored coaching for CEOs, founders, and senior executives navigating leadership transitions, role expansions, and high-stakes business environments.',
    highlights: [
      'One-on-one counsel from seasoned operators',
      'Structured around measurable business outcomes',
      'Accelerates alignment with board and team expectations',
    ],
  },
  {
    id: 'culture-performance',
    badge: 'TPL™',
    title: 'Culture & Performance',
    subtitle: 'Total Performance Leadership™ consulting',
    image: culturePerformanceImg,
    overview:
      'We help boards and CEOs diagnose existing organizational culture, gauge its alignment with business strategy, and deliberately reshape it to drive sustained performance.',
    highlights: [
      'Diagnostic culture mapping and strategic alignment',
      'Moves corporate purpose from platitudes to performance',
      'Builds environments that attract and retain top talent',
    ],
  },
  {
    id: 'board-advisory',
    badge: 'Governance',
    title: 'CEO & Board Advisory',
    subtitle: 'Independent counsel at key inflection points',
    image: boardAdvisoryImg,
    overview:
      'Independent advisory for boards, founders, and private equity sponsors navigating CEO succession, governance structure, and strategic pivots.',
    highlights: [
      'CEO succession planning and transition support',
      'Board composition and governance advisory',
      'Trusted counsel for private equity-backed companies',
    ],
  },
];

export const APPROACH_PILLARS = [
  {
    title: 'The Foresight™ Process',
    description:
      'We initiate every engagement with a comprehensive analysis of your culture, operating environment, and performance expectations before identifying candidates.',
  },
  {
    title: 'Operators First, Advisors by Experience',
    description:
      'Our senior partners have extensive operational experience running businesses and managing P&Ls from the inside—not acting as outside observers.',
  },
  {
    title: '92% Two-Year Retention',
    description:
      'By targeting cultural, behavioral, and contextual fit, we achieve a 92% placement retention rate at the two-year mark compared to an industry average of 55%.',
  },
];

export const INSIGHTS = [
  {
    id: 'culture-strategy-alignment',
    category: 'Culture',
    title: 'Moving Corporate Purpose from Platitudes to Performance',
    date: 'Total Performance Leadership™',
    readTime: '4 min read',
    image: insight1Img,
    summary:
      'Why organizational culture is the decisive factor in executive retention and how boards can align purpose with measurable business outcomes.',
    body: [
      'Executive failure rarely stems from a lack of raw resume qualifications. More often, it is the result of cultural, behavioral, and contextual mismatches that surface after a leader steps into the role.',
      'Through Total Performance Leadership™, boards and CEOs can diagnose existing cultural norms, gauge their alignment with strategic priorities, and deliberately shape an environment that retains top-tier talent.',
    ],
  },
  {
    id: 'ai-executive-governance',
    category: 'Governance',
    title: 'AI & Executive Governance: What Boards Should Look For',
    date: 'TPL Insights',
    readTime: '5 min read',
    image: boardAdvisoryImg,
    summary:
      'Examining how artificial intelligence alters corporate structures, workflow integration, and risk management at the board level.',
    body: [
      'As artificial intelligence reshapes operating models, boards face new questions around governance, risk management, and technology leadership.',
      'Evaluating technology leaders requires looking beyond technical fluency to assess how they integrate AI into human workflows while protecting organizational culture.',
    ],
  },
  {
    id: 'succession-planning-inflection',
    category: 'Leadership',
    title: 'Navigating CEO Succession at Key Inflection Points',
    date: 'TPL Insights',
    readTime: '4 min read',
    image: executiveSearchImg,
    summary:
      'Best practices for boards and founders preparing for leadership transitions and building teams that scale.',
    body: [
      'CEO succession is one of the highest-stakes responsibilities of any board. Starting early with objective assessment tools like VantagePoint™ reduces transition risk.',
      'By defining the leadership attributes required for the next phase of growth, boards can evaluate internal and external candidates with clarity.',
    ],
  },
];

export const TEAM = [
  {
    id: 'rob-andrews',
    name: 'Rob Andrews',
    role: 'Founder, Chairman & CEO',
    location: 'Houston, TX',
    image: partnerRobImg,
    practices: [
      'Global CEO Practice',
      'Consumer Packaged Goods & Durables',
      'Leadership Advisory & Private Equity',
    ],
    bio: 'Rob Andrews is the Founder, Chairman, and Chief Executive Officer of Allen Austin, headquartered in Houston, Texas. Before founding Allen Austin in 1996, Rob served as an operating president for major supermarket and convenience store chains.',
    highlights: [
      'Author of High-Performance Human Capital Leadership',
      'Architect of VantagePoint™ evidence-based leadership assessment',
      'Advises boards and private equity sponsors on CEO succession and cultural alignment',
    ],
  },
];
