export const site = {
  name: 'Rinkal Bhimani',
  initials: 'RB',
  role: 'WordPress Developer',
  location: 'Rajkot, Gujarat, India',
  phone: '+91 9510907205',
  phoneHref: 'tel:+919510907205',
  email: 'rinkalbhimani24@gmail.com',
  linkedin: 'https://linkedin.com/in/rinkal-bhimani-54036829a',
  resume: '/rinkal-bhimani-resume.pdf',
  heroKicker: "HELLO, I'M RINKAL BHIMANI.",
  heroHeading: 'I build websites that make an impact.',
  heroDescription:
    'WordPress Developer with 2+ years of experience crafting responsive WordPress websites, WooCommerce solutions, and AI-powered workflow automations.',
  intro:
    'WordPress Developer with 2+ years of experience building and maintaining WordPress websites, WooCommerce functionality and responsive layouts using Elementor Pro and Bricks Builder.',
  aboutParagraphs: [
    'WordPress Developer with 2+ years of experience building and maintaining WordPress websites, WooCommerce functionality and responsive layouts using Elementor Pro and Bricks Builder.',
    'Skilled in PHP, JavaScript, ACF, Custom Post Types and WordPress REST API integrations.',
    'Also experienced in building AI-powered workflow automations with Make.com and n8n for automated content generation and multi-platform publishing.',
  ],
  education: {
    degree: "Bachelor's Degree",
    institution: 'Saurashtra University',
    period: '2021–2024',
  },
};

export interface SkillGroup {
  number: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    number: '01',
    title: 'WORDPRESS & CMS',
    subtitle: 'Themes, builders & custom architecture',
    items: [
      'WordPress',
      'WooCommerce',
      'Elementor Pro',
      'Bricks Builder',
      'ACF Pro',
      'Custom Post Types',
      'WordPress REST API',
      'Shopify',
    ],
  },
  {
    number: '02',
    title: 'PROGRAMMING',
    subtitle: 'Core web languages & databases',
    items: ['PHP', 'JavaScript', 'AJAX', 'HTML5', 'CSS3', 'Bootstrap', 'MySQL'],
  },
  {
    number: '03',
    title: 'AUTOMATION & APIs',
    subtitle: 'AI pipelines & system integrations',
    items: [
      'Make.com',
      'n8n',
      'OpenAI API',
      'Gemini API',
      'Perplexity API',
      'Webhooks',
      'REST API Integration',
    ],
  },
  {
    number: '04',
    title: 'DEVELOPMENT TOOLS',
    subtitle: 'Version control & local environments',
    items: ['Git', 'GitHub', 'VS Code', 'LocalWP', 'XAMPP'],
  },
];

export interface ExperienceItem {
  stage: string;
  kind: 'training' | 'employment';
  role: string;
  company?: string;
  period: string;
  location: string;
  description?: string;
  pointsLabel: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    stage: 'Stage 01 · Training',
    kind: 'training',
    role: 'PHP & WordPress Trainee',
    period: 'May 2024 – November 2024',
    location: 'Practical Training',
    description: 'Completed practical training in PHP and WordPress development.',
    pointsLabel: 'Training Topics',
    points: [
      'PHP fundamentals.',
      'WordPress fundamentals.',
      'WordPress website development.',
      'HTML, CSS and JavaScript basics.',
      'Understanding WordPress themes and plugins.',
    ],
  },
  {
    stage: 'Stage 02 · Employment',
    kind: 'employment',
    role: 'WordPress Developer',
    company: 'Outright Solutions Pvt. Ltd. (Crescentek)',
    period: 'November 2024 – Present',
    location: 'On-site',
    pointsLabel: 'Key Responsibilities',
    points: [
      'Develop and customize responsive WordPress websites using Elementor Pro and Bricks Builder.',
      'Create dynamic content structures using ACF Pro and Custom Post Types.',
      'Maintain and update live WordPress websites.',
      'Troubleshoot issues, debug errors and fix website bugs.',
      'Work on real estate and property listing websites.',
      'Manage and maintain Shopify stores.',
      'Build workflow automations using Make.com and n8n.',
    ],
  },
];

export interface ProjectItem {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  outcome: string;
  link?: string;
  featured?: boolean;
  details: {
    focus: string;
    implementation: string;
  };
}

// Existing portfolio projects are intentionally retained. All 11 projects preserved.
export const projects: ProjectItem[] = [
  {
    number: '01',
    title: 'Mediplus',
    type: 'Custom WordPress Theme',
    description:
      'A healthcare website theme built from scratch with PHP, HTML, CSS, JavaScript and ACF-powered content fields.',
    tags: ['WordPress', 'PHP', 'ACF', 'JavaScript'],
    outcome: 'Custom theme development',
    featured: true,
    details: {
      focus: 'Bespoke healthcare theme architecture built without relying on pre-built templates.',
      implementation:
        'Structured custom PHP template files, semantic HTML/CSS layouts, interactive JavaScript behaviors, and ACF field groups for editable content sections.',
    },
  },
  {
    number: '02',
    title: 'Student Management System',
    type: 'WordPress Plugin',
    description:
      'A custom plugin concept for managing student information and organizing records within WordPress.',
    tags: ['WordPress', 'PHP', 'MySQL'],
    outcome: 'Custom plugin functionality',
    details: {
      focus: 'Structured record management inside the WordPress admin environment.',
      implementation:
        'Built custom PHP plugin logic backed by MySQL data handling to organize and manage student records directly within WordPress.',
    },
  },
  {
    number: '03',
    title: 'WooCommerce Variable Product Pricing',
    type: 'WooCommerce Extension',
    description:
      'A WooCommerce customization focused on variable product price display, sale badge controls and variation-based price updates.',
    tags: ['WooCommerce', 'PHP', 'JavaScript'],
    outcome: 'Dynamic product pricing UI',
    details: {
      focus: 'Clearer pricing feedback for variable products with multiple options.',
      implementation:
        'Extended WooCommerce templates and hooks with PHP and JavaScript to update displayed prices dynamically per variation and control sale badge visibility.',
    },
  },
  {
    number: '04',
    title: 'Website Details Fetcher',
    type: 'AI Automation Workflow',
    description:
      'An n8n workflow that accepts a domain through a webhook, analyzes website content with an AI API and returns structured business details.',
    tags: ['n8n', 'Webhooks', 'AI API', 'REST API'],
    outcome: 'Automated website research',
    details: {
      focus: 'Automated domain-to-structured-data extraction pipeline.',
      implementation:
        'Configured an n8n webhook trigger that fetches website content, passes it to an AI API for analysis, and outputs structured business information via REST.',
    },
  },
  {
    number: '05',
    title: 'Content Publishing Automation',
    type: 'Marketing Automation',
    description:
      'A Make.com workflow concept connecting RSS content, AI-assisted writing and publishing across digital channels.',
    tags: ['Make.com', 'WordPress', 'AI', 'Automation'],
    outcome: 'Connected content workflow',
    details: {
      focus: 'Streamlining RSS-to-draft content creation and distribution.',
      implementation:
        'Connected RSS feed monitoring in Make.com with AI-assisted copy generation and automated WordPress publishing.',
    },
  },
  {
    number: '06',
    title: 'JB JEWEL',
    type: 'E-commerce Website',
    description:
      'An e-commerce project created as part of academic work, focused on product presentation and online shopping experience.',
    tags: ['WordPress', 'E-commerce', 'CSS'],
    outcome: 'E-commerce project',
    details: {
      focus: 'Visual product presentation and storefront navigation for jewelry.',
      implementation:
        'Designed and styled an academic WordPress e-commerce storefront with custom CSS focused on product browsing.',
    },
  },
  {
    number: '07',
    title: 'Think Pink Realty',
    type: 'Real Estate Website · Full Stack Development',
    description:
      'Developed a real estate website using WordPress, PHP, JavaScript and Bricks Builder, with property listing data integrated through FeedSync and VaultRE.',
    tags: ['WordPress', 'PHP', 'JavaScript', 'Bricks Builder', 'FeedSync', 'VaultRE'],
    outcome: 'Property listing integration',
    link: 'https://www.thinkpinkrealty.com.au/',
    featured: true,
    details: {
      focus: 'Live real estate platform with synchronized property listings.',
      implementation:
        'Built responsive layouts in Bricks Builder alongside custom PHP and JavaScript, integrating external property feeds through FeedSync and VaultRE.',
    },
  },
  {
    number: '08',
    title: 'AI-Powered Social Media & Blog Publishing Automation',
    type: 'Make.com Workflow',
    description:
      'Built an end-to-end Make.com workflow for AI content generation and automated publishing to WordPress, Instagram, Facebook, Brevo, Google Business Profile and LinkedIn.',
    tags: ['Make.com', 'AI APIs', 'WordPress', 'Instagram', 'Facebook', 'Brevo', 'LinkedIn'],
    outcome: 'Multi-platform content publishing',
    featured: true,
    details: {
      focus: 'End-to-end multi-channel publishing from a single automated Make.com scenario.',
      implementation:
        'Orchestrated AI content generation and formatted distribution across WordPress, Instagram, Facebook, Brevo, Google Business Profile, and LinkedIn.',
    },
  },
  {
    number: '09',
    title: 'Seaways Machinery',
    type: 'Client Website',
    description: 'Website development and maintenance as part of client website work.',
    tags: ['WordPress', 'Website Development', 'Maintenance'],
    outcome: 'Client website development & maintenance',
    details: {
      focus: 'Ongoing client website development, updates, and reliability.',
      implementation:
        'Handled WordPress development tasks, layout updates, and ongoing maintenance to keep the live site running smoothly.',
    },
  },
  {
    number: '10',
    title: 'Way Better Laser Clinic',
    type: 'Client Website',
    description: 'Website development and maintenance as part of client website work.',
    tags: ['WordPress', 'Website Development', 'Maintenance'],
    outcome: 'Client website development & maintenance',
    details: {
      focus: 'Client website development and continuous maintenance support.',
      implementation:
        'Delivered WordPress development updates, troubleshooting, and routine maintenance for the clinic website.',
    },
  },
  {
    number: '11',
    title: 'Spice Bazaar',
    type: 'Shopify Store',
    description: 'Shopify store management and maintenance.',
    tags: ['Shopify', 'E-commerce', 'Store Management'],
    outcome: 'Shopify store management & maintenance',
    details: {
      focus: 'Day-to-day Shopify storefront administration and upkeep.',
      implementation:
        'Managed Shopify store updates, product/storefront maintenance, and ongoing e-commerce support.',
    },
  },
];
