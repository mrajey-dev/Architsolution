import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchSiteContent } from '../services/siteContentService';
import { whyUsData } from '../data/whyUs';
import { statsData } from '../data/stats';
import { ecommerceSystemsData } from '../data/ecommerceSystems';

const DEFAULT_SECTIONS = {
  branding: {
    brand_prefix: 'ARCH',
    brand_highlight: 'IT',
    full_name: 'Arch IT Solution',
    logo_url: '/logo.png',
    cta_button_text: 'Get Started',
    systems_badge_text: 'NEW',
    systems_nav_label: '13 Systems'
  },
  hero: {
    screen_brand_letter: 'P',
    screen_brand_name: 'Your logo',
    desktop_title_line1: 'ERP Software',
    desktop_title_highlight: 'For Every Business',
    desktop_description:
      'Transform your business with our powerful, scalable, and intuitive ERP software. Designed to streamline operations and drive growth.',
    desktop_primary_btn: 'Get Started',
    desktop_secondary_btn: 'Learn More',
    tablet_title_line1: 'CRM',
    tablet_title_highlight: 'For Your Business',
    tablet_description:
      'Manage customer relationships, sales, leads, and interactions efficiently from one centralized system.',
    mobile_title_line1: 'App Development',
    mobile_title_highlight: 'Android & iOS',
    mobile_description: 'Beautiful & responsive.',
    happy_customers_count: '18K+',
    happy_customers_label: 'Happy Customers',
    satisfaction_rate: '98%',
    satisfaction_label: 'Satisfaction Rate',
    support_badge: '24/7',
    support_label: 'Support',
    growth_label: 'Live Growth',
    growth_value: '+2.4%',
    likes_count: '1.2K',
    toast_title: 'Project Completed!',
    toast_subtitle: 'Website redesign was completed successfully.',
    avatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    ],
    hero_video_url: '',
    hero_video_title: 'Arch IT Solution Platform Overview',
    hero_video_poster: '/laptop-3d.jpg'
  },
  about: {
    tag: 'Real-Time Business Analytics',
    title_prefix: 'Crafting Software for',
    title_highlight: 'Business Growth',
    subtitle:
      'We engineer high-performance systems with real-time analytics, automated data pipelines, and actionable executive insights.',
    pie_badge: '$14%',
    sales_card_title: 'Sales Insights',
    analytics_badge: 'Business Analytics',
    kpi_title: 'KPI Analysis',
    kpi_growth: '+48.2%',
    center_chart_title: 'Revenue Analytics',
    center_chart_value: '$128.4K',
    showcase_image_url: '/tech-erp-crm-bg.jpg',
    showcase_video_url: '',
    showcase_video_title: 'Inside Our Engineering Architecture'
  },
  vision_mission: {
    tag: 'Our Purpose & Direction',
    title_prefix: 'Guided by Vision, Driven by',
    title_highlight: 'Our Mission',
    subtitle:
      'Our strategic compass and relentless commitment to building high-impact technology solutions that empower enterprises worldwide.',
    vision_badge: 'Long-Term Horizon',
    vision_kicker: 'Strategic Vision',
    vision_title_line1: 'Shaping a Smarter',
    vision_title_highlight: 'Digital Future',
    vision_statement:
      'To become a trusted technology partner for businesses by delivering innovative, intelligent, and scalable digital solutions that simplify operations, drive growth, and shape a smarter digital future.',
    vision_footer_badge: '100% Future-Ready Engineering',
    vision_footer_code: 'HORIZON 2030+',
    vision_points: [
      { label: 'Trusted Partnership', desc: 'Long-term strategic collaboration focused on mutual success' },
      { label: 'Intelligent Digital Solutions', desc: 'Harnessing modern architecture & intelligent automation' },
      { label: 'Scalable Growth', desc: 'Systems designed to expand seamlessly as your operations multiply' }
    ],
    mission_badge: 'Daily Execution',
    mission_kicker: 'Action & Purpose',
    mission_title_line1: 'Empowering Real-World',
    mission_title_highlight: 'Business Success',
    mission_statement:
      'Our mission is to empower businesses with reliable, user-friendly, and customized technology solutions that solve real-world challenges and improve operational efficiency. Through innovation, quality, and customer-focused service, we aim to simplify business processes and help organizations grow in an increasingly digital world.',
    mission_footer_badge: 'Client-Centric Dedication',
    mission_footer_code: 'OPERATIONAL EXCELLENCE',
    mission_points: [
      { label: 'Reliable & Customized Tech', desc: 'Engineered precisely to solve exact operational pain points' },
      { label: 'Operational Efficiency', desc: 'Simplifying complex workflows to unlock team productivity' },
      { label: 'Customer-Focused Service', desc: 'High quality, transparent communication, and dedicated care' }
    ],
    foundations_kicker: 'Core Foundations',
    foundations_title: 'How We Turn Vision & Mission Into Tangible Results',
    foundations_cta_text: 'Collaborate With Us',
    pillars: [
      { icon: 'Cpu', title: 'Intelligent Innovation', desc: 'Developing smart, automated, and future-ready systems tailored to modern demands.', color: '#2563eb' },
      { icon: 'ShieldCheck', title: 'Reliability & Quality', desc: 'Delivering bank-grade stability and resilient architecture you can count on 24/7.', color: '#10b981' },
      { icon: 'Zap', title: 'Operational Simplicity', desc: 'Eliminating workflow friction with intuitive, user-friendly digital tools.', color: '#f59e0b' },
      { icon: 'TrendingUp', title: 'Scalable Growth', desc: 'Architectures engineered to expand smoothly as your customer base and operations scale.', color: '#0584ba' }
    ]
  },
  services_header: {
    tag: 'Engineering Capabilities',
    title_prefix: 'Our Core',
    title_highlight: 'Services & Solutions',
    subtitle: 'An end-to-end digital lifecycle designed to take your ideas from concept to enterprise scale.'
  },
  technology_header: {
    tag: 'Clean Architecture',
    title_prefix: 'Our Core',
    title_highlight: 'Technology Stack',
    subtitle: 'A battle-tested tech pipeline built for security, speed, and easy scalability.'
  },
  why_us_header: {
    tag: 'Why Choose Us',
    title_prefix: 'Built for Businesses That Value',
    title_highlight: 'Results',
    subtitle: 'We deliver custom software products engineered to automate your operations and scale effortlessly.'
  },
  process_header: {
    tag: 'Simple 4-Step Process',
    title_prefix: 'How We Deliver',
    title_highlight: 'Your Software',
    subtitle: 'A fast, predictable engineering workflow designed for quality and speed.'
  },
  projects_header: {
    tag: 'Client Portfolio & Relationships',
    title_prefix: 'Proven Results with',
    title_highlight: 'High-Growth Clients',
    subtitle: 'From initial CRM onboarding to enterprise deployment — see how we deliver measurable value to world-class founders.',
    summary_metrics: [
      { value: '100%', label: 'On-Time Product Delivery', color: '#ea580c', icon: 'TrendingUp' },
      { value: '99.99%', label: 'Enterprise Cloud Reliability', color: '#2563eb', icon: 'ShieldCheck' },
      { value: '40M+', label: 'Global API Invocations', color: '#10b981', icon: 'Globe' }
    ]
  },
  stats_header: {
    tag: 'Proven Business Impact',
    title_prefix: 'Numbers That Define Our',
    title_highlight: 'Track Record'
  },
  testimonials_header: {
    tag: 'Client Endorsements',
    title_prefix: 'Trusted by Visionary',
    title_highlight: 'Tech Leaders',
    subtitle: 'Here is what CTOs, product managers, and founders say about building mission-critical platforms with Arch IT Solution.',
    rating_text: '4.9 / 5.0'
  },
  cta: {
    tag: 'Ready to Build?',
    title_prefix: "Let's Build Your Next",
    title_highlight: 'Digital Product',
    description: 'Whether you need a modern web app, mobile application, or custom software—our engineering team is here to help.',
    button_text: 'Get Free Consultation',
    video_url: ''
  },
  contact: {
    tag: 'Start A Conversation',
    title_prefix: "Let's Discuss Your",
    title_highlight: 'Project Scope',
    subtitle: 'Fill out the form below or reach out directly to our engineering lead for project estimates and architecture advice.',
    card_title: 'Direct Engineering Contact',
    card_description:
      'Our senior tech architects personally review every project proposal within 24 hours. No sales spam—just clear technical feedback and milestone estimates.',
    email: 'arch.it@archenterprises.co.in',
    phone: '+91 8390704453',
    address: 'Khutwadnagar, Nashik, Maharashtra India - 422 008.',
    submit_button_text: 'Submit Project Scope'
  },
  footer: {
    description:
      'Building modern digital experiences, enterprise software, and scalable tech systems for ambitious businesses worldwide.',
    status_badge: 'All Systems Operational ✨',
    copyright_text: 'Arch IT Solution. All rights reserved. Built with modern React.js architecture.',
    github_url: 'https://github.com',
    linkedin_url: 'https://linkedin.com',
    email: 'arch.it@archenterprises.co.in'
  },
  ecommerce_page: {
    tag: '✨ 13 Enterprise Solutions',
    title_prefix: 'E-Commerce & Specialized',
    title_highlight: 'Software Systems',
    subtitle:
      'Explore our battle-tested collection of 13 custom software products—ranging from high-scale E-Commerce Storefronts and Enterprise ERPs to Gym, School, and Construction Management systems.',
    promo_video_url: '',
    promo_video_title: 'Enterprise Systems Walkthrough'
  },
  media_showcase: {
    enabled: false,
    tag: 'Product Walkthroughs',
    title_prefix: 'See Our Solutions',
    title_highlight: 'In Action',
    subtitle: 'Watch live demos of our custom ERP, CRM, E-Commerce, and cloud platforms.',
    featured_video_url: '',
    featured_video_title: 'Arch IT Platform Demo Reel',
    featured_video_description:
      'A closer look at how our software streamlines operations and accelerates business growth.',
    featured_poster_url: '/laptop-3d.jpg'
  },
  media_posts_header: {
    enabled: true,
    auto_scroll: true,
    tag: 'Latest Highlights & Reels',
    title_prefix: 'Featured Posts &',
    title_highlight: 'Product Reels',
    subtitle: 'Explore our latest software launches, UI showcases, and live system walkthroughs.'
  }
};

const DEFAULT_SERVICES = [
  {
    id: 1,
    step: 'OPTION 01',
    number: '01',
    title: 'Web Development',
    subtitle: 'Fast React & Next.js Platforms',
    description: 'High-performance web applications built with modern React architecture and sub-second load speeds.',
    icon_name: 'Monitor',
    color: '#f43f5e',
    glow_color: 'rgba(244, 63, 94, 0.25)',
    features: ['Single Page React Apps', 'SEO & Performance']
  },
  {
    id: 2,
    step: 'OPTION 02',
    number: '02',
    title: 'Mobile App Development',
    subtitle: 'iOS & Android Applications',
    description: 'Native and cross-platform mobile solutions delivering smooth 60fps user experiences.',
    icon_name: 'Rocket',
    color: '#f97316',
    glow_color: 'rgba(249, 115, 22, 0.25)',
    features: ['React Native & Flutter', 'Offline Sync & Push']
  },
  {
    id: 3,
    step: 'OPTION 03',
    number: '03',
    title: 'Custom Enterprise Software',
    subtitle: 'Tailored SaaS & ERP Systems',
    description: 'End-to-end custom software built to streamline complex business workflows and automate operations.',
    icon_name: 'BarChart3',
    color: '#4f46e5',
    glow_color: 'rgba(79, 70, 229, 0.25)',
    features: ['Custom ERP & CRM', 'API Microservices']
  },
  {
    id: 4,
    step: 'OPTION 04',
    number: '04',
    title: 'AI & Automation Systems',
    subtitle: 'Intelligent AI Workflows',
    description: 'Intelligent automation agents, LLM integrations, and predictive data systems to accelerate productivity.',
    icon_name: 'Search',
    color: '#8b5cf6',
    glow_color: 'rgba(139, 92, 246, 0.25)',
    features: ['AI Agent Workflows', 'Smart Data Analytics']
  },
  {
    id: 5,
    step: 'OPTION 05',
    number: '05',
    title: 'Cloud & DevOps Solutions',
    subtitle: 'AWS Cloud Infrastructure',
    description: 'Scalable cloud infrastructure, automated CI/CD deployment pipelines, and 99.9% uptime monitoring.',
    icon_name: 'Settings',
    color: '#06b6d4',
    glow_color: 'rgba(6, 182, 212, 0.25)',
    features: ['AWS & Docker Deploy', 'CI/CD Automation']
  }
];

const DEFAULT_TECHNOLOGIES = [
  {
    id: 'client',
    step: '01',
    name: 'Client Applications',
    subtitle: 'React & Mobile Frontend',
    description: 'High-performance React web interfaces and React Native mobile apps.',
    techs: ['React', 'Next.js', 'React Native', 'TypeScript'],
    icon_name: 'Layout'
  },
  {
    id: 'api',
    step: '02',
    name: 'API Microservices',
    subtitle: 'Node.js & Python Services',
    description: 'Fast REST and GraphQL APIs handling business logic and secure authentication.',
    techs: ['Node.js', 'Express', 'Python', 'GraphQL'],
    icon_name: 'Server'
  },
  {
    id: 'database',
    step: '03',
    name: 'Database Architecture',
    subtitle: 'PostgreSQL & Redis Cache',
    description: 'Relational data schemas, indexing, and high-speed in-memory caching.',
    techs: ['PostgreSQL', 'Redis', 'MongoDB'],
    icon_name: 'Database'
  },
  {
    id: 'cloud',
    step: '04',
    name: 'Cloud & Hosting',
    subtitle: 'AWS & Docker Hosting',
    description: 'Containerized deployment pipelines with automated SSL and 99.9% uptime.',
    techs: ['AWS', 'Docker', 'Kubernetes', 'Vercel'],
    icon_name: 'Cloud'
  }
];

const DEFAULT_PROCESS_STEPS = [
  { id: 1, number: '01', title: 'Plan', icon_name: 'Compass', description: 'Defining requirements, system architecture, and project roadmap.' },
  { id: 2, number: '02', title: 'Design', icon_name: 'Palette', description: 'Crafting modern UI layouts and responsive design prototypes.' },
  { id: 3, number: '03', title: 'Build', icon_name: 'Code', description: 'Developing clean React frontend and reliable backend services.' },
  { id: 4, number: '04', title: 'Launch', icon_name: 'Rocket', description: 'Deploying to cloud servers with 24/7 post-launch support.' }
];

const DEFAULT_PROJECTS = [
  {
    id: 'kierra',
    group_type: 'active',
    name: 'Kierra Mango',
    role: 'CEO at Pulse',
    url: 'www.pulse.com',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    tag: 'Ready to buy',
    status_label: 'Enterprise Client',
    project_title: 'Pulse HealthTech ERP',
    metrics: '+340% Efficiency',
    impact: 'Automated 120,000+ patient records with HIPAA-compliant React & Node architecture.',
    tech: ['React', 'Next.js', 'PostgreSQL', 'Docker']
  },
  {
    id: 'infosteam',
    group_type: 'active',
    name: 'Sarah Chen',
    role: 'CTO at InfoSteam',
    url: 'www.infosteam.io',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    tag: 'Closed Won',
    status_label: 'Scale-up Partner',
    project_title: 'InfoSteam Global Logistics',
    metrics: '99.99% Uptime',
    impact: 'Real-time freight telemetry tracking handling 15M daily geo-coordinate events.',
    tech: ['React Native', 'AWS IoT', 'Redis', 'Python']
  },
  {
    id: 'angel',
    group_type: 'prospect',
    name: 'Angel Dokidis',
    role: 'CMO at Info wave',
    url: 'www.infowave.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    tag: 'In Negotiation',
    status_label: 'AI Platform',
    project_title: 'InfoWave AI Insights Engine',
    metrics: '10x Speedup',
    impact: 'Automated predictive marketing engine powered by custom LLM pipeline & Next.js UI.',
    tech: ['Next.js', 'FastAPI', 'PyTorch', 'Tailwind']
  },
  {
    id: 'datavibe',
    group_type: 'prospect',
    name: 'Marcus Vance',
    role: 'VP Engineering at DataVibe',
    url: 'www.datavibe.ai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    tag: 'Proposal Sent',
    status_label: 'Fintech Cloud',
    project_title: 'DataVibe Financial Core',
    metrics: '<30ms Latency',
    impact: 'High-frequency algorithmic trade reconciliation dashboard with sub-second websocket streaming.',
    tech: ['React', 'TypeScript', 'Go', 'Kubernetes']
  }
];

const DEFAULT_MEDIA_POSTS = [
  {
    id: 1,
    title: 'Next-Gen ERP & Analytics Workspace',
    description: 'Unified dashboards, live KPIs, and automated workflows built for scaling enterprises.',
    media_type: 'image',
    media_url: '/laptop-3d.jpg',
    badge: 'Featured Build'
  },
  {
    id: 2,
    title: 'Enterprise ERP & CRM Architecture',
    description: 'Modular multi-tenant systems connecting sales, billing, inventory, and workforce portals.',
    media_type: 'image',
    media_url: '/tech-erp-crm-bg.jpg',
    badge: 'System Architecture'
  },
  {
    id: 3,
    title: 'Real-Time Fintech Data Pipelines',
    description: 'Sub-second transaction intelligence and interactive executive reporting.',
    media_type: 'image',
    media_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    badge: 'Fintech UI'
  },
  {
    id: 4,
    title: 'High-Converting E-Commerce Platforms',
    description: 'Headless React & Next.js storefronts engineered for speed and global checkout.',
    media_type: 'image',
    media_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    badge: 'E-Commerce'
  }
];

const DEFAULT_STATE = {
  sections: DEFAULT_SECTIONS,
  services: DEFAULT_SERVICES,
  technologies: DEFAULT_TECHNOLOGIES,
  whyUs: whyUsData.map((w) => ({ ...w, icon_name: w.icon })),
  processSteps: DEFAULT_PROCESS_STEPS,
  projects: DEFAULT_PROJECTS,
  stats: statsData,
  ecommerceSystems: ecommerceSystemsData.map((s) => ({
    ...s,
    icon_name: s.icon,
    short_desc: s.shortDesc,
    full_desc: s.fullDesc,
    tech_stack: s.techStack,
    ideal_for: s.idealFor
  })),
  mediaPosts: DEFAULT_MEDIA_POSTS
};

const SiteContentContext = createContext({
  content: DEFAULT_STATE,
  loading: true,
  isDynamic: false,
  refreshContent: async () => {},
  getSection: (key) => DEFAULT_SECTIONS[key] || {}
});

export const SiteContentProvider = ({ children }) => {
  const [content, setContent] = useState(DEFAULT_STATE);
  const [loading, setLoading] = useState(true);
  const [isDynamic, setIsDynamic] = useState(false);

  const applyFetchedData = (data) => {
    const mergedSections = { ...DEFAULT_SECTIONS };
    if (data.sections && typeof data.sections === 'object') {
      Object.keys(data.sections).forEach((key) => {
        mergedSections[key] = {
          ...(DEFAULT_SECTIONS[key] || {}),
          ...(data.sections[key] || {})
        };
      });
    }

    setContent({
      sections: mergedSections,
      services: Array.isArray(data.services) && data.services.length > 0 ? data.services : DEFAULT_STATE.services,
      technologies:
        Array.isArray(data.technologies) && data.technologies.length > 0
          ? data.technologies
          : DEFAULT_STATE.technologies,
      whyUs: Array.isArray(data.whyUs) && data.whyUs.length > 0 ? data.whyUs : DEFAULT_STATE.whyUs,
      processSteps:
        Array.isArray(data.processSteps) && data.processSteps.length > 0
          ? data.processSteps
          : DEFAULT_STATE.processSteps,
      projects: Array.isArray(data.projects) && data.projects.length > 0 ? data.projects : DEFAULT_STATE.projects,
      stats: Array.isArray(data.stats) && data.stats.length > 0 ? data.stats : DEFAULT_STATE.stats,
      ecommerceSystems:
        Array.isArray(data.ecommerceSystems) && data.ecommerceSystems.length > 0
          ? data.ecommerceSystems
          : DEFAULT_STATE.ecommerceSystems,
      mediaPosts:
        Array.isArray(data.mediaPosts) ? data.mediaPosts : DEFAULT_STATE.mediaPosts
    });
    setIsDynamic(true);
  };

  const loadContent = useCallback(async () => {
    try {
      const data = await fetchSiteContent();
      applyFetchedData(data);
    } catch {
      setIsDynamic(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchSiteContent()
      .then((data) => {
        if (!cancelled) applyFetchedData(data);
      })
      .catch(() => {
        if (!cancelled) setIsDynamic(false);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const getSection = useCallback(
    (key) => content.sections[key] || DEFAULT_SECTIONS[key] || {},
    [content.sections]
  );

  return (
    <SiteContentContext.Provider
      value={{
        content,
        loading,
        isDynamic,
        refreshContent: loadContent,
        getSection
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

export const useSiteContent = () => useContext(SiteContentContext);
