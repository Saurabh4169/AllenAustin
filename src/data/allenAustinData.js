import houstonHero from '../assets/images/houston-hero.jpg';
import executiveSearchImg from '../assets/images/executive-search.jpg';
import leadershipAssessmentImg from '../assets/images/leadership-assessment.jpg';
import executiveCoachingImg from '../assets/images/executive-coaching.jpg';
import culturePerformanceImg from '../assets/images/culture-performance.jpg';
import boardAdvisoryImg from '../assets/images/board-advisory.jpg';
import partnerRobImg from '../assets/images/partner-rob.jpg';
import partnerLizImg from '../assets/images/partner-liz.jpg';
import partnerEdieImg from '../assets/images/partner-edie.jpg';
import partnerGaryImg from '../assets/images/partner-gary.jpg';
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
    role: 'Chairman & Chief Executive Officer',
    location: 'Houston, TX',
    image: partnerRobImg,
    practices: [
      'Global CEO Practice',
      'Consumer Packaged Goods & Durables',
      'Leadership Advisory & Private Equity',
    ],
    bio: 'Based in Houston, Rob Andrews is Founder & Chief Executive Officer of Allen Austin. Rob leads Allen Austin’s global CEO, Consumer Packaged Goods & Durables Practice, and is also a member of the firm’s Leadership Advisory, Private Equity, Industrial, and Marketing Officer practices.',
    highlights: [
      'Author of High-Performance Human Capital Leadership',
      'Architect of VantagePoint™ evidence-based leadership assessment',
      'Advises boards and private equity sponsors on CEO succession and cultural alignment',
    ],
  },
  {
    id: 'liz-townsend',
    name: 'Liz Townsend',
    role: 'Senior Partner',
    location: 'Houston, TX',
    image: partnerLizImg,
    practices: ['Leadership Advisory', 'Consumer Goods & Services', 'Health, Fitness & Restaurants'],
    bio: 'Based in Houston, Texas, Liz Townsend is part of the Leadership Advisory segment of Allen Austin. Liz specializes in Consumer Goods and Services with emphasis on Health, Fitness and Restaurant brands, bringing thirteen years of P&L operating experience with 24 Hour Fitness.',
    highlights: [
      'Specializes in Consumer Goods, Health, Fitness & Restaurant brands',
      '13 years as a P&L operator with 24 Hour Fitness',
      'Houston-based Senior Partner in Leadership Advisory',
    ],
  },
  {
    id: 'edie-bartlett',
    name: 'Edie Bartlett',
    role: 'Senior Partner',
    location: 'Houston, TX',
    image: partnerEdieImg,
    practices: ['Consumer & Retail', 'Marketing Officer', 'Industrial'],
    bio: 'Based in Houston, Edie Bartlett is a Senior Partner and a member of the firm’s Consumer & Retail, Marketing Officer, Business Development, and Industrial practices, with over 20 years of executive leadership experience in CPG.',
    highlights: [
      'Over 20 years in executive leadership roles at Warner Brothers, MGM Studio, and Starz',
      'Deep expertise across CPG distribution and retail',
      'Member of Marketing Officer and Industrial practices',
    ],
  },
  {
    id: 'gary-skarke',
    name: 'Gary Skarke',
    role: 'Senior Partner',
    location: 'Houston, TX',
    image: partnerGaryImg,
    practices: ['Business Transformation', 'Industrial IoT', 'Digital Transformation'],
    bio: 'Based in Houston, Gary Skarke serves as a Senior Partner with Allen Austin. Gary is a versatile business executive with a track record of business transformation using leading-edge technology, robotics, automation, and Industrial IoT.',
    highlights: [
      'Expertise in Industrial Internet of Things (IoT) and smart connected products',
      'Leads digital transformation, robotics, and automation engagements',
      'Houston-based Senior Partner',
    ],
  },
  {
    id: 'stephen-buchanan',
    name: 'Stephen Buchanan',
    role: 'Partner',
    location: 'Houston, TX',
    image: executiveSearchImg,
    practices: ['Executive Search', 'Leadership Advisory'],
    bio: 'Partner at Allen Austin bringing specialized industry knowledge and functional expertise to retained executive search and leadership advisory engagements.',
    highlights: ['Partner, Allen Austin', 'Retained executive search practitioner'],
  },
  {
    id: 'chantelle-dugas-wester',
    name: 'Chantelle Dugas Wester',
    role: 'Partner',
    location: 'Houston, TX',
    image: leadershipAssessmentImg,
    practices: ['Executive Search', 'Leadership Advisory'],
    bio: 'Partner at Allen Austin supporting boards and executive teams with culture-aligned retained search and advisory.',
    highlights: ['Partner, Allen Austin', 'Culture-aligned executive search'],
  },
  {
    id: 'ara-megerdichian',
    name: 'Ara Megerdichian',
    role: 'Partner',
    location: 'Houston, TX',
    image: boardAdvisoryImg,
    practices: ['Executive Search', 'Leadership Advisory'],
    bio: 'Partner at Allen Austin delivering senior-led executive search and advisory services.',
    highlights: ['Partner, Allen Austin', 'Senior-led search execution'],
  },
  {
    id: 'nick-mcquarry',
    name: 'Nick McQuarry',
    role: 'Partner',
    location: 'Houston, TX',
    image: executiveCoachingImg,
    practices: ['Executive Search', 'Leadership Advisory'],
    bio: 'Partner at Allen Austin focused on retained executive search and organizational leadership.',
    highlights: ['Partner, Allen Austin', 'Executive search & advisory'],
  },
  {
    id: 'pat-carlucci',
    name: 'Pat Carlucci',
    role: 'Partner',
    location: 'Houston, TX',
    image: culturePerformanceImg,
    practices: ['Executive Search', 'Leadership Advisory'],
    bio: 'Partner at Allen Austin bringing deep operational and search expertise to client engagements.',
    highlights: ['Partner, Allen Austin', 'Operational & search expertise'],
  },
  {
    id: 'bill-higgs',
    name: 'Bill Higgs',
    role: 'Senior Advisor',
    location: 'Houston, TX',
    image: executiveSearchImg,
    practices: ['Leadership Advisory'],
    bio: 'Senior Advisor at Allen Austin providing strategic counsel to boards and CEOs.',
    highlights: ['Senior Advisor, Allen Austin'],
  },
  {
    id: 'bob-aylward',
    name: 'Bob Aylward',
    role: 'Senior Advisor',
    location: 'Houston, TX',
    image: leadershipAssessmentImg,
    practices: ['Leadership Advisory'],
    bio: 'Senior Advisor at Allen Austin supporting executive leadership engagements.',
    highlights: ['Senior Advisor, Allen Austin'],
  },
  {
    id: 'dwane-ruiz',
    name: 'Dwane Ruiz',
    role: 'Senior Advisor',
    location: 'Houston, TX',
    image: boardAdvisoryImg,
    practices: ['Leadership Advisory'],
    bio: 'Senior Advisor at Allen Austin advising senior leaders and boards.',
    highlights: ['Senior Advisor, Allen Austin'],
  },
  {
    id: 'michael-obrien',
    name: "Michael J. O'Brien",
    role: 'Senior Advisor',
    location: 'Houston, TX',
    image: executiveCoachingImg,
    practices: ['Leadership Advisory'],
    bio: 'Senior Advisor at Allen Austin supporting retained search and advisory.',
    highlights: ['Senior Advisor, Allen Austin'],
  },
  {
    id: 'jackie-gorman',
    name: 'Jackie Gorman',
    role: 'Senior Advisor',
    location: 'Houston, TX',
    image: culturePerformanceImg,
    practices: ['Leadership Advisory'],
    bio: 'Senior Advisor at Allen Austin partnering with boards and executive leadership.',
    highlights: ['Senior Advisor, Allen Austin'],
  },
  {
    id: 'mike-rome',
    name: 'Mike Rome',
    role: 'Senior Advisor',
    location: 'Houston, TX',
    image: executiveSearchImg,
    practices: ['Leadership Advisory'],
    bio: 'Senior Advisor at Allen Austin advising CEOs and leadership teams.',
    highlights: ['Senior Advisor, Allen Austin'],
  },
  {
    id: 'elizabeth-andrews',
    name: 'Elizabeth Andrews',
    role: 'Director, Practice Development',
    location: 'Houston, TX',
    image: insight1Img,
    practices: ['Practice Development'],
    bio: 'Director, Practice Development at Allen Austin.',
    highlights: ['Director, Practice Development'],
  },
  {
    id: 'madisen-townsend',
    name: 'Madisen Townsend',
    role: 'Associate',
    location: 'Houston, TX',
    image: leadershipAssessmentImg,
    practices: ['Executive Search'],
    bio: 'Associate at Allen Austin supporting retained executive search engagements.',
    highlights: ['Associate, Allen Austin'],
  },
  {
    id: 'gladis-sanchez',
    name: 'Gladis Sanchez',
    role: 'Analyst',
    location: 'Houston, TX',
    image: insight1Img,
    practices: ['Executive Search'],
    bio: 'Analyst at Allen Austin supporting search research and client delivery.',
    highlights: ['Analyst, Allen Austin'],
  },
];
