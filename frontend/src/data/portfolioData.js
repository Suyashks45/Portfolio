export const siteConfig = {
  defaultTheme: 'dark',
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],
  github: {
    username: 'Suyashks45',
    maxRepos: 6,
    featuredRepos: [
      'Django-tutorial',
      '-AI-Powered-Medical-Diagnosis-System',
    ],
  },
}

export const profile = {
  name: 'Suyash Kumar',
  monogram: 'SK',
  heroGreeting: "Hi, I'm",
  title: 'QA Engineer & Automation Tester',
  availabilityLabel: 'Open to QA Engineer & Automation Roles',
  shortAvailability: 'QA · API · Playwright',
  animatedRoles: [
    'QA Engineer',
    'QA Automation Engineer',
    'Manual & API Tester',
    'Playwright (TypeScript) Tester',
  ],
  heroTagline:
    'Ensuring software reliability across web, mobile, and REST APIs through structured FRS-based test design, Postman validation, Jira defect lifecycle management, and Playwright automation in TypeScript.',
  avatarUrl: '/Profile.png',
  email: 'suyashkumar.273311@gmail.com',
  phone: '+91-8756654223',
  location: 'Maharajganj, Uttar Pradesh, India',
  currentStatus: 'B.Tech CSIT · Nov 2022 – July 2026',
  social: {
    github: 'https://github.com/Suyashks45',
    linkedin: 'https://www.linkedin.com/in/suyash-kumar-781114263/',
    leetcode: 'https://leetcode.com/u/SuyashKumar45/',
    facebook: 'https://www.facebook.com/suyash.kumar.7739814/',
  },
  aboutParagraphs: [
    "I'm a detail-oriented QA Engineer with hands-on experience in functional, regression, UI, smoke, sanity, and API testing across merchant, consumer-facing, and telecom platforms.",
    'During my QA Internship at Paytm (One97 Communications Ltd.), I authored 500+ test cases directly from FRS documents, validated REST APIs across 3+ CMS modules (admin, merchant, and bank panels) with Postman, and managed defect lifecycles in Jira alongside engineering teams.',
    'I also tested end-to-end telecom platforms (Ooredoo & Zamtel) covering payments, localization, and B2B/B2C/C2C flows—and continue sharpening automation with Playwright (TypeScript) alongside 300+ solved DSA problems.',
  ],
  education: {
    degree: 'B.Tech — Computer Science & IT',
    institution: 'Dronacharya Group of Institutions, Greater Noida',
    period: 'Nov 2022 – July 2026',
    score: 'SGPA: 7.36',
    history: [
      {
        level: 'B.Tech in CSIT',
        school: 'Dronacharya Group of Institutions, Greater Noida, U.P.',
        detail: 'Nov 2022 – July 2026',
      },
      {
        level: 'Sr. Secondary School (XII)',
        school: 'RPM Academy, Gorakhpur, U.P.',
        detail: 'April 2020 – May 2021',
      },
      {
        level: 'High School (X)',
        school: 'Sacred Heart Sr. Secondary School',
        detail: '2019 · 78.6%',
      },
    ],
  },
  dsaStats: {
    count: '500+',
    label: 'Test Cases Authored',
    detail: 'From FRS docs at Paytm (plus 300+ DSA solved)',
  },
  coreFocusAreas: [
    {
      title: 'Manual & Functional QA',
      description:
        'Designing test scenarios from FRS documents covering functional, UI, regression, smoke, sanity, negative, and boundary cases.',
      icon: 'shield',
    },
    {
      title: 'API Validation',
      description:
        'Validating REST APIs across admin, merchant, and bank CMS panels using Postman with negative and boundary payloads.',
      icon: 'server',
    },
    {
      title: 'Playwright Automation',
      description:
        'Building reliable TypeScript test suites with locators, assertions, retry/trace configuration, and HTML reporting.',
      icon: 'code',
    },
    {
      title: 'Defect Lifecycle & Agile',
      description:
        'Logging clear reproducible defects with severity and evidence in Jira, coordinating fixes, and running regression cycles.',
      icon: 'check',
    },
  ],
  careerTimeline: [
    {
      period: 'Apr 2020 – May 2021',
      title: 'Sr. Secondary School',
      subtitle: 'RPM Academy, Gorakhpur, U.P.',
      description:
        'Completed senior secondary education with strong analytical and computer science fundamentals.',
      tag: 'Education',
    },
    {
      period: 'Nov 2022 – July 2026',
      title: 'B.Tech — CSIT',
      subtitle: 'Dronacharya Group of Institutions',
      description:
        'Undergraduate engineering degree covering software engineering, DBMS, networking, SQL, and programming.',
      tag: 'Education',
    },
    {
      period: 'Feb – Mar 2025',
      title: 'AI & Full-Stack Intern',
      subtitle: 'AICTE (TechSaksham)',
      description:
        'Built ML predictive pipelines and responsive React + Django applications with REST APIs.',
      tag: 'Internship',
    },
    {
      period: 'Apr – Oct 2025',
      title: 'QA Intern (QA Automation)',
      subtitle: 'Paytm (One97 Communications Ltd.)',
      description:
        'Wrote 500+ test cases from FRS, tested 3+ CMS REST APIs in Postman, tracked bugs in Jira, and tested Ooredoo & Zamtel platforms.',
      tag: 'QA Experience',
    },
  ],
  heroHighlights: [
    { value: '500+', label: 'Test Cases', sub: 'From FRS Docs' },
    { value: '3+', label: 'CMS Modules', sub: 'Postman API QA' },
    { value: '2', label: 'Telecom Apps', sub: 'Ooredoo · Zamtel' },
    { value: 'TS', label: 'Playwright', sub: 'UI Automation' },
  ],
  resume: {
    filePath: '/My_Resume.pdf',
    fileName: 'Suyash_Kumar_Resume.pdf',
    version: 'QA Profile Resume',
    lastUpdated: 'Playwright · Postman · Jira',
    summary:
      'Tailored for QA Engineer & Automation roles — featuring Paytm QA Intern experience (500+ FRS test cases, 3+ CMS REST APIs), Ooredoo & Zamtel end-to-end telecom QA projects, Playwright (TypeScript), Postman, and Jira.',
  },
}

export const experiences = [
  {
    id: 'paytm-qa-intern',
    position: 'QA Intern (QA Automation)',
    company: 'Paytm (One97 Communications Ltd.)',
    duration: 'April 2025 – Oct. 2025',
    location: 'Noida, U.P.',
    employmentType: 'Internship',
    badge: 'Primary QA Role',
    current: true,
    summary:
      "Executed functional, regression, UI, and REST API testing across Paytm's merchant and consumer-facing web and mobile applications as well as telecom QA engagements.",
    points: [
      "Performed functional, regression, and UI testing on Paytm's merchant and consumer-facing web and mobile applications.",
      'Wrote 500+ test cases from FRS documents, covering edge cases for payment and merchant flows.',
      'Validated REST APIs for 3+ CMS modules (admin, merchant, and bank panels) using Postman, including negative and boundary testing.',
      'Logged, tracked, and retested defects in Jira, working closely with developers to confirm fixes.',
    ],
    technologies: [
      'Functional & Regression QA',
      'UI Testing',
      'Postman',
      'REST APIs',
      'Jira',
      'FRS Test Design',
      'Playwright (TypeScript)',
    ],
  },
  {
    id: 'aicte-ai-intern',
    position: 'AI Intern',
    company: 'AICTE (TechSaksham)',
    duration: 'February – March 2025',
    location: 'Greater Noida',
    employmentType: 'Internship',
    badge: 'Machine Learning',
    current: false,
    summary:
      'Worked on applied machine learning workflows from data cleaning and preprocessing pipelines to predictive modeling and stakeholder documentation.',
    points: [
      'Developed ML models for predictive analytics.',
      'Implemented structured data preprocessing pipelines.',
      'Documented technical findings and presented outcomes to stakeholders.',
      'Gained hands-on expertise in scikit-learn and exploratory data analysis.',
    ],
    technologies: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Data Analysis'],
  },
  {
    id: 'aicte-fullstack-intern',
    position: 'Full Stack Web Development Intern',
    company: 'AICTE (TechSaksham)',
    duration: 'February – March 2025',
    location: 'Remote',
    employmentType: 'Internship',
    badge: 'Web Engineering',
    current: false,
    summary:
      'Built responsive full-stack web applications combining React frontends with Django REST APIs and relational database schemas.',
    points: [
      'Built responsive web applications using React and Django.',
      'Implemented REST APIs and normalized database schemas.',
      'Deployed applications to production-ready environments.',
      'Mentored peers on web development best practices.',
    ],
    technologies: ['React', 'Django', 'REST APIs', 'SQL', 'Web Deployment'],
  },
]

// Primary QA Resume Skill Groups (exact match to uploaded QA resume)
export const qaSkillGroups = [
  {
    category: 'Testing Types',
    title: 'Testing Types',
    description:
      'Comprehensive coverage across user journeys, APIs, edge conditions, and cross-browser stability.',
    icon: 'shield',
    skills: [
      'Functional Testing',
      'Regression Testing',
      'UI Testing',
      'API Testing',
      'End-to-End Testing',
      'Negative & Boundary Testing',
      'Cross-Browser Testing',
      'Sanity Testing',
      'Smoke Testing',
    ],
  },
  {
    category: 'Testing Practices',
    title: 'Testing Practices',
    description:
      'Structured QA methodology from FRS requirement analysis through Jira defect closure.',
    icon: 'check',
    skills: [
      'Test Case Design',
      'Test Scenarios from FRS',
      'Edge Case Analysis',
      'Bug Reporting & Tracking',
      'SDLC / STLC',
      'Agile',
    ],
  },
  {
    category: 'Automation',
    title: 'Test Automation',
    description:
      'Modern UI automation and execution diagnostics powered by Playwright and TypeScript.',
    icon: 'code',
    skills: [
      'Playwright (TypeScript)',
      'HTML Reporting',
      'Retry & Trace Configuration',
      'Locators',
      'Assertions',
    ],
  },
  {
    category: 'QA Tools',
    title: 'Tools & Version Control',
    description:
      'Daily API testing, defect lifecycle management, and collaborative source control tools.',
    icon: 'wrench',
    skills: ['Postman', 'Jira', 'Playwright Test', 'Git', 'GitHub'],
  },
  {
    category: 'Languages & DBs',
    title: 'Programming & Databases',
    description:
      'Core scripting languages and SQL/NoSQL querying to verify backend state and test data.',
    icon: 'database',
    skills: ['C++', 'Python', 'SQL', 'TypeScript', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Soft Skills',
    title: 'Soft Skills',
    description:
      'Collaborative engineering habits essential for high-signal bug triage and team quality.',
    icon: 'users',
    skills: ['Analytical Thinking', 'Attention to Detail', 'Communication', 'Teamwork'],
  },
]

export const skillCategoryMeta = {
  Languages: {
    title: 'Programming Languages',
    description: 'Core languages for backend logic, scripting, DSA problem solving, and automation.',
    icon: 'code',
  },
  Web: {
    title: 'Web Technologies',
    description: 'Frameworks and standards for building responsive UIs and RESTful backend APIs.',
    icon: 'globe',
  },
  Databases: {
    title: 'Databases',
    description: 'Relational and document data stores for reliable persistence and querying.',
    icon: 'database',
  },
  Cloud: {
    title: 'Cloud Platforms',
    description: 'Cloud fundamentals and deployment environments for modern applications.',
    icon: 'cloud',
  },
  Testing: {
    title: 'Testing & Automation',
    description: 'End-to-end automated testing tools ensuring software and payment flow reliability.',
    icon: 'shield',
  },
  Tools: {
    title: 'Developer Tools',
    description: 'Version control, collaboration, and API debugging workflow utilities.',
    icon: 'wrench',
  },
}

export const fallbackSkills = qaSkillGroups

// Featured QA Internship Projects from uploaded QA resume
export const qaProjects = [
  {
    id: 'ooredoo-qa',
    title: 'Ooredoo Web Platform: QA Testing',
    description:
      "End-to-end manual, functional, UI, regression, and smoke testing of Ooredoo's telecom platform spanning recharge flows, bilingual localization, banners, and gamification.",
    category: 'QA Testing',
    period: 'Internship Project · Manual, Functional, UI, Regression, Smoke',
    visual: 'ooredoo',
    details: [
      "Tested end-to-end user flows of Ooredoo's telecom website, covering mobile recharge plans, subscription purchase plans, and rewards and referral features.",
      'Designed and executed test cases for mobile recharge: plan selection, payment flow, and invalid input and boundary scenarios.',
      'Verified English and Arabic language switching, checking content accuracy, layout, and navigation consistency in both languages.',
      'Validated hero banner creation and display, including content, links, images, and responsiveness across screen sizes.',
      'Tested gamification features such as the Spin the Wheel game, covering reward logic, repeat-play limits, and result display.',
      'Reported defects with clear steps to reproduce, severity, and evidence, and ran regression cycles after fixes.',
    ],
    techStack: [
      'Manual Testing',
      'Functional',
      'UI Testing',
      'Regression',
      'Smoke Testing',
      'RTL / EN-AR QA',
    ],
    contribution:
      'Owned end-to-end functional, UI, localization (English/Arabic), and regression validation across Ooredoo telecom journeys—ensuring clear reproducible bug reports with evidence and post-fix retesting.',
    architectureHighlights: [
      'Bilingual RTL/LTR layout verification across navigation, content accuracy, and responsive breakpoints',
      'Edge-case matrix covering recharge plan selection, invalid payment inputs, and boundary conditions',
      'Business-rule validation for Spin the Wheel gamification (reward distribution & repeat-play caps)',
    ],
    githubLink: '',
    liveUrl: '',
  },
  {
    id: 'zamtel-qa',
    title: 'Zamtel: QA Testing',
    description:
      'Comprehensive manual, functional, UI, regression, smoke, and sanity QA for Zamtel telecom and Zamtel Money covering onboarding, bundles, and B2B/B2C/C2C payments.',
    category: 'QA Testing',
    period: 'Internship Project · Manual, Functional, UI, Regression, Smoke, Sanity',
    visual: 'zamtel',
    details: [
      'Tested customer and merchant onboarding flow: registration, field validation, verification steps, and invalid or duplicate data scenarios.',
      'Tested prepaid plans and voice, SMS, and data bundles plan selection, pricing display, purchase flow, and invalid input scenarios.',
      'Tested Zamtel Money features such as wallet transfers, quick loans, and bill/tax payments, including negative and boundary cases (invalid amounts, insufficient balance, incorrect details).',
      'Tested B2B (business to business), B2C (business to customer), and C2C (customer to customer) transactions, verifying transaction status, amount and balance updates, and failure and limit scenarios.',
      'Reported defects with clear steps to reproduce, severity, and evidence, and ran regression cycles after fixes.',
    ],
    techStack: [
      'Manual Testing',
      'Functional',
      'UI Testing',
      'Regression',
      'Smoke & Sanity',
      'Fintech QA',
    ],
    contribution:
      'Executed deep negative, boundary, and transaction-integrity testing across Zamtel onboarding, telecom bundles, and Zamtel Money wallet/loan/bill-payment modules.',
    architectureHighlights: [
      'Financial accuracy checks across B2B, B2C, and C2C transaction status transitions and balance updates',
      'Negative & boundary coverage for insufficient balance, invalid amounts, duplicate onboarding, and limits',
      'Structured defect triage with reproducible steps, severity tagging, evidence attachments, and regression sign-off',
    ],
    githubLink: '',
    liveUrl: '',
  },
]

export const projectEnrichment = {
  1: {
    category: 'Full-Stack Web',
    period: 'Django · Web Application',
    visual: 'recipe',
    contribution:
      'Designed and implemented the complete Django application including authentication flows, profile dashboards, media-backed recipe CRUD, ORM ingredient search, and responsive Bootstrap views with thorough manual flow testing.',
    architectureHighlights: [
      'Server-rendered MVC architecture using Django views, templates, and ORM query filtering',
      'Secure media storage pipeline via FileField/ImageField for uploaded recipe imagery',
      'Edge-case tested auth, upload validation, and search queries across user sessions',
    ],
    liveUrl: '',
  },
  2: {
    category: 'AI & ML',
    period: 'Python · Machine Learning',
    visual: 'medical',
    contribution:
      'Built data preprocessing pipelines, trained supervised ML classification models in scikit-learn using Pandas and NumPy, and wrapped predictions in an accessible interactive web interface.',
    architectureHighlights: [
      'End-to-end ML pipeline from symptom preprocessing and feature formatting to model inference',
      'Clean separation between trained model evaluation logic and interactive user interface',
      'Focused on clarity and fast real-time risk assessment feedback for healthcare screening',
    ],
    liveUrl: '',
  },
  3: {
    category: 'Full-Stack Web',
    period: 'MERN Stack · Real-Time',
    visual: 'auction',
    contribution:
      'Engineered full-stack authentication, separate buyer/seller dashboards, role-based access control, and real-time bidding state updates backed by WebSockets and MongoDB.',
    architectureHighlights: [
      'Role-based access control separating buyer bidding and seller listing workflows',
      'Event-driven live bid synchronization via WebSockets with persistent MongoDB storage',
      'Modular React frontend communicating with Express.js and Node.js REST APIs',
    ],
    liveUrl: '',
  },
}

export const fallbackProjects = [
  {
    id: 1,
    title: 'Recipe Website',
    description:
      'A recipe-sharing platform with user authentication, CRUD operations, image upload, and search functionality.',
    details: [
      'Developed a recipe-sharing platform with user authentication, profile dashboards, and CRUD operations for recipe management.',
      "Implemented image upload functionality for recipes using Django's FileField/ImageField with media file handling.",
      'Integrated search functionality with Django ORM queries to filter recipes by name/ingredients across the platform.',
      'Designed a responsive UI using Bootstrap; tested all flows manually, including edge cases for auth, upload, and search.',
    ],
    techStack: ['HTML', 'CSS', 'Bootstrap', 'Python', 'Django'],
    githubLink: 'https://github.com/Suyashks45/Django-tutorial',
  },
  {
    id: 2,
    title: 'AI-Powered Medical Diagnosis System',
    description:
      'An AI diagnostic system using ML models to analyze symptoms and provide real-time risk assessments.',
    details: [
      'Built an AI-based system to help detect diseases early using machine learning algorithms.',
      'Analyzed medical data to improve prediction accuracy and assist healthcare professionals.',
      'Designed a simple web interface using Flask and Bootstrap for easy user interaction.',
      'Worked on data preprocessing and model training using Pandas and Scikit-learn.',
    ],
    techStack: ['Python', 'Streamlit', 'scikit-learn', 'Pandas', 'NumPy'],
    githubLink: 'https://github.com/Suyashks45/-AI-Powered-Medical-Diagnosis-System',
  },
  {
    id: 3,
    title: 'Online Auction Platform',
    description:
      'A MERN-stack auction platform with real-time bidding, role-based access control, and secure transactions.',
    details: [
      'Built a full-stack auction platform with real-time bidding and role-based access control.',
      'Implemented secure authentication and separate buyer/seller dashboards for personalized workflows.',
      'Created a responsive bidding system with live updates using WebSockets and MongoDB storage.',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    githubLink: 'https://github.com/Suyashks45',
  },
]

export const certifications = [
  {
    id: 'cisco-cybersecurity',
    title: 'Cybersecurity Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'January 2024',
    category: 'Security',
    description:
      'Foundational certification covering cybersecurity principles, network defense strategies, and security best practices.',
    icon: 'shield',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'google-ai-essentials',
    title: 'Google AI Essentials',
    issuer: 'Google',
    date: 'February 2025',
    category: 'AI & ML',
    description:
      'Practical foundations in generative AI, effective prompting, responsible AI practices, and productivity workflows.',
    icon: 'award',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'cisco-python-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco',
    date: 'February 2025',
    category: 'Programming',
    description:
      'Core Python programming concepts including data structures, functions, modules, exceptions, and problem solving.',
    icon: 'code',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'google-data-analytics',
    title: 'Data Analytics Essentials',
    issuer: 'Google',
    date: 'March 2025',
    category: 'Data & Analytics',
    description:
      'Data cleaning, analysis workflows, visualization fundamentals, and insight generation for decision-making.',
    icon: 'barChart',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'c-training',
    title: 'C Training Certificate',
    issuer: 'Training Certification',
    date: 'January 2024',
    category: 'Programming',
    description:
      'Hands-on training covering C fundamentals, memory concepts, control flow, and structured programming.',
    icon: 'award',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'academic-achievements',
    title: 'DSA Milestone & CSI Membership',
    issuer: 'LeetCode · GeeksforGeeks · Dronacharya Group of Institutions',
    date: 'Ongoing',
    category: 'Achievements',
    description:
      'Solved 300+ DSA problems across LeetCode and GeeksforGeeks while pursuing B.Tech CSIT and participating in Computer Society of India (CSI).',
    icon: 'graduation',
    imageUrl: '',
    credentialUrl: 'https://leetcode.com/u/SuyashKumar45/',
  },
]

export function isValidHttpUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    const parsed = new URL(url.trim())
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}
