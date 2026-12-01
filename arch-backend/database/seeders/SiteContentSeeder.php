<?php

namespace Database\Seeders;

use App\Models\CmsEcommerceSystem;
use App\Models\CmsMediaPost;
use App\Models\CmsProcessStep;
use App\Models\CmsProject;
use App\Models\CmsService;
use App\Models\CmsStat;
use App\Models\CmsTechnology;
use App\Models\CmsWhyUs;
use App\Models\MediaAsset;
use App\Models\SiteSection;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SiteContentSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Default Admin Account
        User::updateOrCreate(
            ['email' => 'admin@archenterprises.co.in'],
            [
                'name' => 'Arch IT Admin',
                'password' => Hash::make('ArchAdmin@2026'),
                'is_admin' => true,
            ]
        );

        // 2. Site Sections (Texts, Descriptions, Images, Videos, Contact Info, Navigation/Footer)
        $sections = [
            'branding' => [
                'title' => 'Brand & Navigation',
                'content' => [
                    'brand_prefix' => 'ARCH',
                    'brand_highlight' => 'IT',
                    'full_name' => 'Arch IT Solution',
                    'logo_url' => '/logo.png',
                    'cta_button_text' => 'Get Started',
                    'systems_badge_text' => 'NEW',
                    'systems_nav_label' => '13 Systems',
                ],
            ],
            'hero' => [
                'title' => 'Hero Showcase & Promo Video',
                'content' => [
                    'screen_brand_letter' => 'P',
                    'screen_brand_name' => 'Your logo',
                    'desktop_title_line1' => 'ERP Software',
                    'desktop_title_highlight' => 'For Every Business',
                    'desktop_description' => 'Transform your business with our powerful, scalable, and intuitive ERP software. Designed to streamline operations and drive growth.',
                    'desktop_primary_btn' => 'Get Started',
                    'desktop_secondary_btn' => 'Learn More',
                    'tablet_title_line1' => 'CRM',
                    'tablet_title_highlight' => 'For Your Business',
                    'tablet_description' => 'Manage customer relationships, sales, leads, and interactions efficiently from one centralized system.',
                    'mobile_title_line1' => 'App Development',
                    'mobile_title_highlight' => 'Android & iOS',
                    'mobile_description' => 'Beautiful & responsive.',
                    'happy_customers_count' => '18K+',
                    'happy_customers_label' => 'Happy Customers',
                    'satisfaction_rate' => '98%',
                    'satisfaction_label' => 'Satisfaction Rate',
                    'support_badge' => '24/7',
                    'support_label' => 'Support',
                    'growth_label' => 'Live Growth',
                    'growth_value' => '+2.4%',
                    'likes_count' => '1.2K',
                    'toast_title' => 'Project Completed!',
                    'toast_subtitle' => 'Website redesign was completed successfully.',
                    'avatars' => [
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
                        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
                        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
                    ],
                    'hero_video_url' => '',
                    'hero_video_title' => 'Arch IT Solution Platform Overview',
                    'hero_video_poster' => '/laptop-3d.jpg',
                ],
            ],
            'about' => [
                'title' => 'About & Business Analytics',
                'content' => [
                    'tag' => 'Real-Time Business Analytics',
                    'title_prefix' => 'Crafting Software for',
                    'title_highlight' => 'Business Growth',
                    'subtitle' => 'We engineer high-performance systems with real-time analytics, automated data pipelines, and actionable executive insights.',
                    'pie_badge' => '$14%',
                    'sales_card_title' => 'Sales Insights',
                    'analytics_badge' => 'Business Analytics',
                    'kpi_title' => 'KPI Analysis',
                    'kpi_growth' => '+48.2%',
                    'center_chart_title' => 'Revenue Analytics',
                    'center_chart_value' => '$128.4K',
                    'showcase_image_url' => '/tech-erp-crm-bg.jpg',
                    'showcase_video_url' => '',
                    'showcase_video_title' => 'Inside Our Engineering Architecture',
                ],
            ],
            'vision_mission' => [
                'title' => 'Vision & Mission',
                'content' => [
                    'tag' => 'Our Purpose & Direction',
                    'title_prefix' => 'Guided by Vision, Driven by',
                    'title_highlight' => 'Our Mission',
                    'subtitle' => 'Our strategic compass and relentless commitment to building high-impact technology solutions that empower enterprises worldwide.',
                    'vision_badge' => 'Long-Term Horizon',
                    'vision_kicker' => 'Strategic Vision',
                    'vision_title_line1' => 'Shaping a Smarter',
                    'vision_title_highlight' => 'Digital Future',
                    'vision_statement' => 'To become a trusted technology partner for businesses by delivering innovative, intelligent, and scalable digital solutions that simplify operations, drive growth, and shape a smarter digital future.',
                    'vision_footer_badge' => '100% Future-Ready Engineering',
                    'vision_footer_code' => 'HORIZON 2030+',
                    'vision_points' => [
                        ['label' => 'Trusted Partnership', 'desc' => 'Long-term strategic collaboration focused on mutual success'],
                        ['label' => 'Intelligent Digital Solutions', 'desc' => 'Harnessing modern architecture & intelligent automation'],
                        ['label' => 'Scalable Growth', 'desc' => 'Systems designed to expand seamlessly as your operations multiply'],
                    ],
                    'mission_badge' => 'Daily Execution',
                    'mission_kicker' => 'Action & Purpose',
                    'mission_title_line1' => 'Empowering Real-World',
                    'mission_title_highlight' => 'Business Success',
                    'mission_statement' => 'Our mission is to empower businesses with reliable, user-friendly, and customized technology solutions that solve real-world challenges and improve operational efficiency. Through innovation, quality, and customer-focused service, we aim to simplify business processes and help organizations grow in an increasingly digital world.',
                    'mission_footer_badge' => 'Client-Centric Dedication',
                    'mission_footer_code' => 'OPERATIONAL EXCELLENCE',
                    'mission_points' => [
                        ['label' => 'Reliable & Customized Tech', 'desc' => 'Engineered precisely to solve exact operational pain points'],
                        ['label' => 'Operational Efficiency', 'desc' => 'Simplifying complex workflows to unlock team productivity'],
                        ['label' => 'Customer-Focused Service', 'desc' => 'High quality, transparent communication, and dedicated care'],
                    ],
                    'foundations_kicker' => 'Core Foundations',
                    'foundations_title' => 'How We Turn Vision & Mission Into Tangible Results',
                    'foundations_cta_text' => 'Collaborate With Us',
                    'pillars' => [
                        ['icon' => 'Cpu', 'title' => 'Intelligent Innovation', 'desc' => 'Developing smart, automated, and future-ready systems tailored to modern demands.', 'color' => '#2563eb'],
                        ['icon' => 'ShieldCheck', 'title' => 'Reliability & Quality', 'desc' => 'Delivering bank-grade stability and resilient architecture you can count on 24/7.', 'color' => '#10b981'],
                        ['icon' => 'Zap', 'title' => 'Operational Simplicity', 'desc' => 'Eliminating workflow friction with intuitive, user-friendly digital tools.', 'color' => '#f59e0b'],
                        ['icon' => 'TrendingUp', 'title' => 'Scalable Growth', 'desc' => 'Architectures engineered to expand smoothly as your customer base and operations scale.', 'color' => '#0584ba'],
                    ],
                ],
            ],
            'services_header' => [
                'title' => 'Services Section Header',
                'content' => [
                    'tag' => 'Engineering Capabilities',
                    'title_prefix' => 'Our Core',
                    'title_highlight' => 'Services & Solutions',
                    'subtitle' => 'An end-to-end digital lifecycle designed to take your ideas from concept to enterprise scale.',
                ],
            ],
            'technology_header' => [
                'title' => 'Technology Stack Header',
                'content' => [
                    'tag' => 'Clean Architecture',
                    'title_prefix' => 'Our Core',
                    'title_highlight' => 'Technology Stack',
                    'subtitle' => 'A battle-tested tech pipeline built for security, speed, and easy scalability.',
                ],
            ],
            'why_us_header' => [
                'title' => 'Why Choose Us Header',
                'content' => [
                    'tag' => 'Why Choose Us',
                    'title_prefix' => 'Built for Businesses That Value',
                    'title_highlight' => 'Results',
                    'subtitle' => 'We deliver custom software products engineered to automate your operations and scale effortlessly.',
                ],
            ],
            'process_header' => [
                'title' => 'Process Section Header',
                'content' => [
                    'tag' => 'Simple 4-Step Process',
                    'title_prefix' => 'How We Deliver',
                    'title_highlight' => 'Your Software',
                    'subtitle' => 'A fast, predictable engineering workflow designed for quality and speed.',
                ],
            ],
            'projects_header' => [
                'title' => 'Projects & Client Portfolio Header',
                'content' => [
                    'tag' => 'Client Portfolio & Relationships',
                    'title_prefix' => 'Proven Results with',
                    'title_highlight' => 'High-Growth Clients',
                    'subtitle' => 'From initial CRM onboarding to enterprise deployment — see how we deliver measurable value to world-class founders.',
                    'summary_metrics' => [
                        ['value' => '100%', 'label' => 'On-Time Product Delivery', 'color' => '#ea580c', 'icon' => 'TrendingUp'],
                        ['value' => '99.99%', 'label' => 'Enterprise Cloud Reliability', 'color' => '#2563eb', 'icon' => 'ShieldCheck'],
                        ['value' => '40M+', 'label' => 'Global API Invocations', 'color' => '#10b981', 'icon' => 'Globe'],
                    ],
                ],
            ],
            'stats_header' => [
                'title' => 'Track Record Stats Header',
                'content' => [
                    'tag' => 'Proven Business Impact',
                    'title_prefix' => 'Numbers That Define Our',
                    'title_highlight' => 'Track Record',
                ],
            ],
            'testimonials_header' => [
                'title' => 'Testimonials Section Header',
                'content' => [
                    'tag' => 'Client Endorsements',
                    'title_prefix' => 'Trusted by Visionary',
                    'title_highlight' => 'Tech Leaders',
                    'subtitle' => 'Here is what CTOs, product managers, and founders say about building mission-critical platforms with Arch IT Solution.',
                    'rating_text' => '4.9 / 5.0',
                ],
            ],
            'cta' => [
                'title' => 'Call To Action Banner',
                'content' => [
                    'tag' => 'Ready to Build?',
                    'title_prefix' => "Let's Build Your Next",
                    'title_highlight' => 'Digital Product',
                    'description' => 'Whether you need a modern web app, mobile application, or custom software—our engineering team is here to help.',
                    'button_text' => 'Get Free Consultation',
                    'video_url' => '',
                ],
            ],
            'contact' => [
                'title' => 'Contact Section & Company Details',
                'content' => [
                    'tag' => 'Start A Conversation',
                    'title_prefix' => "Let's Discuss Your",
                    'title_highlight' => 'Project Scope',
                    'subtitle' => 'Fill out the form below or reach out directly to our engineering lead for project estimates and architecture advice.',
                    'card_title' => 'Direct Engineering Contact',
                    'card_description' => 'Our senior tech architects personally review every project proposal within 24 hours. No sales spam—just clear technical feedback and milestone estimates.',
                    'email' => 'arch.it@archenterprises.co.in',
                    'phone' => '+91 8390704453',
                    'address' => 'Khutwadnagar, Nashik, Maharashtra India - 422 008.',
                    'submit_button_text' => 'Submit Project Scope',
                ],
            ],
            'footer' => [
                'title' => 'Footer Content & Links',
                'content' => [
                    'description' => 'Building modern digital experiences, enterprise software, and scalable tech systems for ambitious businesses worldwide.',
                    'status_badge' => 'All Systems Operational ✨',
                    'copyright_text' => 'Arch IT Solution. All rights reserved. Built with modern React.js architecture.',
                    'github_url' => 'https://github.com',
                    'linkedin_url' => 'https://linkedin.com',
                    'email' => 'arch.it@archenterprises.co.in',
                ],
            ],
            'ecommerce_page' => [
                'title' => '13 Systems / E-Commerce Page',
                'content' => [
                    'tag' => '✨ 13 Enterprise Solutions',
                    'title_prefix' => 'E-Commerce & Specialized',
                    'title_highlight' => 'Software Systems',
                    'subtitle' => 'Explore our battle-tested collection of 13 custom software products—ranging from high-scale E-Commerce Storefronts and Enterprise ERPs to Gym, School, and Construction Management systems.',
                    'promo_video_url' => '',
                    'promo_video_title' => 'Enterprise Systems Walkthrough',
                ],
            ],
            'media_showcase' => [
                'title' => 'Video & Media Showcase Section',
                'content' => [
                    'enabled' => false,
                    'tag' => 'Product Walkthroughs',
                    'title_prefix' => 'See Our Solutions',
                    'title_highlight' => 'In Action',
                    'subtitle' => 'Watch live demos of our custom ERP, CRM, E-Commerce, and cloud platforms.',
                    'featured_video_url' => '',
                    'featured_video_title' => 'Arch IT Platform Demo Reel',
                    'featured_video_description' => 'A closer look at how our software streamlines operations and accelerates business growth.',
                    'featured_poster_url' => '/laptop-3d.jpg',
                ],
            ],
            'media_posts_header' => [
                'title' => 'Posts & Video Feed Section',
                'content' => [
                    'enabled' => true,
                    'auto_scroll' => true,
                    'tag' => 'Latest Highlights & Reels',
                    'title_prefix' => 'Featured Posts &',
                    'title_highlight' => 'Product Reels',
                    'subtitle' => 'Explore our latest software launches, UI showcases, and live system walkthroughs.',
                ],
            ],
        ];

        foreach ($sections as $key => $data) {
            SiteSection::firstOrCreate(
                ['section_key' => $key],
                [
                    'title' => $data['title'],
                    'content' => $data['content'],
                ]
            );
        }

        // 3. Core Services
        if (CmsService::count() === 0) {
            $services = [
                [
                    'step' => 'OPTION 01',
                    'number' => '01',
                    'title' => 'Web Development',
                    'subtitle' => 'Fast React & Next.js Platforms',
                    'description' => 'High-performance web applications built with modern React architecture and sub-second load speeds.',
                    'icon_name' => 'Monitor',
                    'color' => '#f43f5e',
                    'glow_color' => 'rgba(244, 63, 94, 0.25)',
                    'features' => ['Single Page React Apps', 'SEO & Performance'],
                    'tech_stack' => ['React', 'Next.js', 'Vite', 'TypeScript'],
                    'sort_order' => 1,
                ],
                [
                    'step' => 'OPTION 02',
                    'number' => '02',
                    'title' => 'Mobile App Development',
                    'subtitle' => 'iOS & Android Applications',
                    'description' => 'Native and cross-platform mobile solutions delivering smooth 60fps user experiences.',
                    'icon_name' => 'Rocket',
                    'color' => '#f97316',
                    'glow_color' => 'rgba(249, 115, 22, 0.25)',
                    'features' => ['React Native & Flutter', 'Offline Sync & Push'],
                    'tech_stack' => ['React Native', 'Flutter', 'iOS', 'Android'],
                    'sort_order' => 2,
                ],
                [
                    'step' => 'OPTION 03',
                    'number' => '03',
                    'title' => 'Custom Enterprise Software',
                    'subtitle' => 'Tailored SaaS & ERP Systems',
                    'description' => 'End-to-end custom software built to streamline complex business workflows and automate operations.',
                    'icon_name' => 'BarChart3',
                    'color' => '#4f46e5',
                    'glow_color' => 'rgba(79, 70, 229, 0.25)',
                    'features' => ['Custom ERP & CRM', 'API Microservices'],
                    'tech_stack' => ['Node.js', 'Python', 'PostgreSQL', 'Docker'],
                    'sort_order' => 3,
                ],
                [
                    'step' => 'OPTION 04',
                    'number' => '04',
                    'title' => 'AI & Automation Systems',
                    'subtitle' => 'Intelligent AI Workflows',
                    'description' => 'Intelligent automation agents, LLM integrations, and predictive data systems to accelerate productivity.',
                    'icon_name' => 'Search',
                    'color' => '#8b5cf6',
                    'glow_color' => 'rgba(139, 92, 246, 0.25)',
                    'features' => ['AI Agent Workflows', 'Smart Data Analytics'],
                    'tech_stack' => ['OpenAI', 'Python', 'FastAPI', 'VectorDB'],
                    'sort_order' => 4,
                ],
                [
                    'step' => 'OPTION 05',
                    'number' => '05',
                    'title' => 'Cloud & DevOps Solutions',
                    'subtitle' => 'AWS Cloud Infrastructure',
                    'description' => 'Scalable cloud infrastructure, automated CI/CD deployment pipelines, and 99.9% uptime monitoring.',
                    'icon_name' => 'Settings',
                    'color' => '#06b6d4',
                    'glow_color' => 'rgba(6, 182, 212, 0.25)',
                    'features' => ['AWS & Docker Deploy', 'CI/CD Automation'],
                    'tech_stack' => ['AWS', 'Docker', 'Kubernetes', 'Redis'],
                    'sort_order' => 5,
                ],
            ];
            foreach ($services as $item) {
                CmsService::create($item);
            }
        }

        // 4. Core Technology Stack
        if (CmsTechnology::count() === 0) {
            $techs = [
                [
                    'step' => '01',
                    'name' => 'Client Applications',
                    'subtitle' => 'React & Mobile Frontend',
                    'description' => 'High-performance React web interfaces and React Native mobile apps.',
                    'techs' => ['React', 'Next.js', 'React Native', 'TypeScript'],
                    'icon_name' => 'Layout',
                    'sort_order' => 1,
                ],
                [
                    'step' => '02',
                    'name' => 'API Microservices',
                    'subtitle' => 'Node.js & Python Services',
                    'description' => 'Fast REST and GraphQL APIs handling business logic and secure authentication.',
                    'techs' => ['Node.js', 'Express', 'Python', 'GraphQL'],
                    'icon_name' => 'Server',
                    'sort_order' => 2,
                ],
                [
                    'step' => '03',
                    'name' => 'Database Architecture',
                    'subtitle' => 'PostgreSQL & Redis Cache',
                    'description' => 'Relational data schemas, indexing, and high-speed in-memory caching.',
                    'techs' => ['PostgreSQL', 'Redis', 'MongoDB'],
                    'icon_name' => 'Database',
                    'sort_order' => 3,
                ],
                [
                    'step' => '04',
                    'name' => 'Cloud & Hosting',
                    'subtitle' => 'AWS & Docker Hosting',
                    'description' => 'Containerized deployment pipelines with automated SSL and 99.9% uptime.',
                    'techs' => ['AWS', 'Docker', 'Kubernetes', 'Vercel'],
                    'icon_name' => 'Cloud',
                    'sort_order' => 4,
                ],
            ];
            foreach ($techs as $item) {
                CmsTechnology::create($item);
            }
        }

        // 5. Why Choose Us
        if (CmsWhyUs::count() === 0) {
            $whyUs = [
                ['title' => 'Fast & Predictable Delivery', 'description' => 'Structured milestone roadmaps ensuring your software launches on schedule.', 'icon_name' => 'Zap', 'sort_order' => 1],
                ['title' => 'Clean Modular Architecture', 'description' => 'Maintainable React & backend codebase built for easy future scaling.', 'icon_name' => 'Layers', 'sort_order' => 2],
                ['title' => 'Enterprise-Grade Security', 'description' => 'Bank-grade data encryption, role access controls, and strict compliance.', 'icon_name' => 'ShieldCheck', 'sort_order' => 3],
                ['title' => '99.9% Uptime Guarantee', 'description' => 'Monitored cloud infrastructure built for high availability and zero downtime.', 'icon_name' => 'Clock', 'sort_order' => 4],
            ];
            foreach ($whyUs as $item) {
                CmsWhyUs::create($item);
            }
        }

        // 6. Process Steps
        if (CmsProcessStep::count() === 0) {
            $steps = [
                ['number' => '01', 'title' => 'Plan', 'icon_name' => 'Compass', 'description' => 'Defining requirements, system architecture, and project roadmap.', 'sort_order' => 1],
                ['number' => '02', 'title' => 'Design', 'icon_name' => 'Palette', 'description' => 'Crafting modern UI layouts and responsive design prototypes.', 'sort_order' => 2],
                ['number' => '03', 'title' => 'Build', 'icon_name' => 'Code', 'description' => 'Developing clean React frontend and reliable backend services.', 'sort_order' => 3],
                ['number' => '04', 'title' => 'Launch', 'icon_name' => 'Rocket', 'description' => 'Deploying to cloud servers with 24/7 post-launch support.', 'sort_order' => 4],
            ];
            foreach ($steps as $item) {
                CmsProcessStep::create($item);
            }
        }

        // 7. Client Projects
        if (CmsProject::count() === 0) {
            $projects = [
                [
                    'group_type' => 'active',
                    'name' => 'Kierra Mango',
                    'role' => 'CEO at Pulse',
                    'url' => 'www.pulse.com',
                    'avatar' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
                    'image_url' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
                    'tag' => 'Ready to buy',
                    'status_label' => 'Enterprise Client',
                    'project_title' => 'Pulse HealthTech ERP',
                    'metrics' => '+340% Efficiency',
                    'impact' => 'Automated 120,000+ patient records with HIPAA-compliant React & Node architecture.',
                    'tech' => ['React', 'Next.js', 'PostgreSQL', 'Docker'],
                    'sort_order' => 1,
                ],
                [
                    'group_type' => 'active',
                    'name' => 'Sarah Chen',
                    'role' => 'CTO at InfoSteam',
                    'url' => 'www.infosteam.io',
                    'avatar' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
                    'image_url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                    'tag' => 'Closed Won',
                    'status_label' => 'Scale-up Partner',
                    'project_title' => 'InfoSteam Global Logistics',
                    'metrics' => '99.99% Uptime',
                    'impact' => 'Real-time freight telemetry tracking handling 15M daily geo-coordinate events.',
                    'tech' => ['React Native', 'AWS IoT', 'Redis', 'Python'],
                    'sort_order' => 2,
                ],
                [
                    'group_type' => 'prospect',
                    'name' => 'Angel Dokidis',
                    'role' => 'CMO at Info wave',
                    'url' => 'www.infowave.com',
                    'avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                    'image_url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
                    'tag' => 'In Negotiation',
                    'status_label' => 'AI Platform',
                    'project_title' => 'InfoWave AI Insights Engine',
                    'metrics' => '10x Speedup',
                    'impact' => 'Automated predictive marketing engine powered by custom LLM pipeline & Next.js UI.',
                    'tech' => ['Next.js', 'FastAPI', 'PyTorch', 'Tailwind'],
                    'sort_order' => 3,
                ],
                [
                    'group_type' => 'prospect',
                    'name' => 'Marcus Vance',
                    'role' => 'VP Engineering at DataVibe',
                    'url' => 'www.datavibe.ai',
                    'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
                    'image_url' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
                    'tag' => 'Proposal Sent',
                    'status_label' => 'Fintech Cloud',
                    'project_title' => 'DataVibe Financial Core',
                    'metrics' => '<30ms Latency',
                    'impact' => 'High-frequency algorithmic trade reconciliation dashboard with sub-second websocket streaming.',
                    'tech' => ['React', 'TypeScript', 'Go', 'Kubernetes'],
                    'sort_order' => 4,
                ],
            ];
            foreach ($projects as $item) {
                CmsProject::create($item);
            }
        }

        // 8. Stats
        if (CmsStat::count() === 0) {
            $stats = [
                ['value' => 50, 'suffix' => '+', 'label' => 'Projects Delivered', 'description' => 'Web, mobile, and custom software systems.', 'sort_order' => 1],
                ['value' => 99.9, 'suffix' => '%', 'label' => 'Uptime Reliability', 'description' => 'Monitored cloud infrastructure.', 'sort_order' => 2],
                ['value' => 100, 'suffix' => '%', 'label' => 'On-Time Delivery', 'description' => 'Predictable milestone execution.', 'sort_order' => 3],
                ['value' => 24, 'suffix' => '/7', 'label' => 'Engineering Support', 'description' => 'Dedicated post-launch SLA support.', 'sort_order' => 4],
            ];
            foreach ($stats as $item) {
                CmsStat::create($item);
            }
        }

        // 9. Specialized E-Commerce & Enterprise Systems (13 systems)
        if (CmsEcommerceSystem::count() === 0) {
            $systems = [
                [
                    'slug' => 'ecommerce-websites',
                    'title' => 'E-Commerce Websites & Storefronts',
                    'category' => 'Commerce & Web',
                    'icon_name' => 'ShoppingBag',
                    'short_desc' => 'Custom high-converting digital storefronts engineered for fast checkout, global payments, and extreme traffic spikes.',
                    'full_desc' => 'We build enterprise e-commerce platforms using Headless React, Next.js, and Shopify Plus. Featuring sub-second page loads, automated inventory synchronization, multi-currency support, and conversion-optimized checkout flows.',
                    'features' => ['Headless Storefront Architecture (Next.js + Shopify/Stripe)', 'Multi-Currency & Regional Tax Automated Calculation', 'Real-Time Inventory & Multi-Warehouse Sync', 'AI-Powered Product Recommendation Engine', 'One-Click Express Checkout & Digital Wallets', 'Subscription & Recurring Order Billing Engine'],
                    'tech_stack' => ['React', 'Next.js', 'Stripe API', 'Shopify GraphQL', 'TailwindCSS', 'Redis'],
                    'metrics' => '40% Higher Conversion Rate',
                    'ideal_for' => 'D2C Brands, Retail Chains, Wholesale Distributors',
                    'sort_order' => 1,
                ],
                [
                    'slug' => 'erp',
                    'title' => 'ERP (Enterprise Resource Planning)',
                    'category' => 'Enterprise & ERP',
                    'icon_name' => 'Layers',
                    'short_desc' => 'Unified enterprise system integrating finance, supply chain, human capital, and operational intelligence.',
                    'full_desc' => 'A comprehensive cloud ERP solution that breaks down operational silos. Monitor real-time cash flow, streamline procurement workflows, automate vendor management, and gain instant executive dashboard insights.',
                    'features' => ['Financial Management & Automated General Ledger', 'Supply Chain & Purchase Order Automation', 'Resource Scheduling & Capacity Planning', 'Multi-Company & Multi-Branch Consolidation', 'Real-Time Executive Analytics Dashboards', 'Role-Based Security & Audit Trail Logs'],
                    'tech_stack' => ['Node.js', 'PostgreSQL', 'React', 'Docker', 'Redis', 'GraphQL'],
                    'metrics' => '60% Reduced Operational Costs',
                    'ideal_for' => 'Manufacturing, Enterprise Firms, Logistics Operations',
                    'sort_order' => 2,
                ],
                [
                    'slug' => 'crm',
                    'title' => 'CRM (Customer Relationship Management)',
                    'category' => 'Sales & Growth',
                    'icon_name' => 'Users',
                    'short_desc' => '360° customer relationship suite for pipeline tracking, automated lead scoring, and customer retention.',
                    'full_desc' => 'Empower sales teams to close deals faster with automated lead distribution, visual Kanban pipelines, email tracking, and AI-assisted deal forecasting.',
                    'features' => ['Visual Deal Pipeline & Lead Stage Automation', 'Omnichannel Communication Sync (Email, Call Logs, WhatsApp)', 'AI Lead Scoring & Automated Follow-Up Triggers', 'Customer Ticket Escalation & Helpdesk Support', 'Sales Performance Analytics & Commission Calc', 'Seamless Contact Import & Third-Party API Sync'],
                    'tech_stack' => ['React', 'TypeScript', 'Express.js', 'PostgreSQL', 'WebSockets'],
                    'metrics' => '3.5x Faster Deal Closure',
                    'ideal_for' => 'B2B Sales Teams, SaaS Companies, Real Estate Agencies',
                    'sort_order' => 3,
                ],
                [
                    'slug' => 'customise-crm',
                    'title' => 'Customized CRM Solutions',
                    'category' => 'Sales & Growth',
                    'icon_name' => 'Sliders',
                    'short_desc' => "Bespoke CRM software built strictly around your company's proprietary workflows, approval logic, and API endpoints.",
                    'full_desc' => 'Off-the-shelf CRMs often force your team to adjust to rigid workflows. Our customized CRM solutions are tailored around your unique sales steps, custom data fields, compliance rules, and internal software stack.',
                    'features' => ['Custom Workflow Rules & Approval Logic', 'Bespoke Data Schemas & Unlimited Custom Fields', 'Deep Integration with Legacy Internal Databases', 'White-Labeled Branding & Tailored UI Layouts', 'Custom Role Permissions & Security Policies', 'Dedicated On-Premise or Private Cloud Hosting'],
                    'tech_stack' => ['React', 'Go', 'Python FastAPI', 'PostgreSQL', 'Docker'],
                    'metrics' => '100% Tailored Fit Guarantee',
                    'ideal_for' => 'Specialized Enterprise Firms, Financial Services, Healthcare',
                    'sort_order' => 4,
                ],
                [
                    'slug' => 'hrms',
                    'title' => 'HRMS (Human Resource Management System)',
                    'category' => 'HR & Workforce',
                    'icon_name' => 'UserCheck',
                    'short_desc' => 'Centralized workforce portal for employee onboarding, leave management, performance appraisals, and asset tracking.',
                    'full_desc' => 'Modernize HR operations with employee self-service portals, automated leave approvals, digitized document vaults, objective performance reviews, and organizational chart mapping.',
                    'features' => ['Employee Self-Service Mobile & Web Portal', 'Automated Leave Request & Approval Workflows', 'Performance Review & KPI Appraisal System', 'Digital Document Vault & Contract Management', 'Asset Allocation & IT Hardware Tracking', 'Recruitment Portal & Candidate ATS Tracking'],
                    'tech_stack' => ['React', 'Node.js', 'PostgreSQL', 'TailwindCSS', 'AWS S3'],
                    'metrics' => '85% Paperwork Automated',
                    'ideal_for' => 'Growing Enterprises, Tech Companies, Corporate Staffing',
                    'sort_order' => 5,
                ],
                [
                    'slug' => 'payroll',
                    'title' => 'Payroll Management System',
                    'category' => 'HR & Workforce',
                    'icon_name' => 'CreditCard',
                    'short_desc' => 'Automated salary calculation engine handling tax deductions, direct deposits, pay slips, and compliance.',
                    'full_desc' => 'Ensure zero-error payroll processing. Automatically compute gross salaries, overtime, bonuses, tax withholdings, statutory contributions, and generate downloadable digital pay slips.',
                    'features' => ['Automated Salary, Overtime & Bonus Engine', 'Tax Bracket Calculation & Compliance Reports', 'One-Click Bank Direct Deposit File Generation', 'Automated Digital Pay Slip Delivery via Email/SMS', 'Loan, Advance & Reimbursement Deductions', 'Integration with HRMS & Attendance Devices'],
                    'tech_stack' => ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
                    'metrics' => '100% Zero Calculation Errors',
                    'ideal_for' => 'Small Businesses, Large Corporations, Industrial Plants',
                    'sort_order' => 6,
                ],
                [
                    'slug' => 'inventory-management',
                    'title' => 'Inventory Management System',
                    'category' => 'Operations & Logistics',
                    'icon_name' => 'Package',
                    'short_desc' => 'Real-time multi-warehouse stock tracker with barcode integration, low-stock alerts, and batch tracking.',
                    'full_desc' => 'Prevent stockouts and overstock costs. Track inventory levels across multiple warehouses in real time, generate barcode labels, set automated purchase reorder triggers, and manage serial number warranties.',
                    'features' => ['Multi-Warehouse Real-Time Stock Tracking', 'Barcode & QR Scanner Device Integration', 'Automated Low-Stock Email/SMS Alerts', 'Batch Number, Expiry Date & Warranty Logs', 'Purchase Reorder Automation & Vendor Sync', 'Stock Valuation Reports (FIFO / LIFO / Average)'],
                    'tech_stack' => ['React', 'Node.js', 'PostgreSQL', 'WebSockets', 'Chart.js'],
                    'metrics' => '99.8% Inventory Accuracy',
                    'ideal_for' => 'Wholesalers, Warehouses, E-Commerce Brands, Retailers',
                    'sort_order' => 7,
                ],
                [
                    'slug' => 'application-development',
                    'title' => 'Application Development (Mobile & PWA)',
                    'category' => 'Software & Tech',
                    'icon_name' => 'Smartphone',
                    'short_desc' => 'Native iOS & Android apps plus Progressive Web Applications with smooth 60fps animations and offline capabilities.',
                    'full_desc' => 'We craft high-performance mobile applications using React Native and Flutter. From consumer-facing mobile apps to internal field-agent tools with offline synchronization and biometric auth.',
                    'features' => ['Native iOS & Android App Development', 'Progressive Web Apps (PWA) with Offline Access', 'Push Notification & Deep Linking Engine', 'Biometric Login (FaceID / Fingerprint)', 'In-App Payments & In-App Subscriptions', 'App Store (iOS) & Google Play Store Publishing'],
                    'tech_stack' => ['React Native', 'Flutter', 'iOS Swift', 'Android Kotlin', 'Firebase'],
                    'metrics' => '60 FPS Native Performance',
                    'ideal_for' => 'Startups, On-Demand Services, Mobile Product Companies',
                    'sort_order' => 8,
                ],
                [
                    'slug' => 'website',
                    'title' => 'Website & Web Portals',
                    'category' => 'Commerce & Web',
                    'icon_name' => 'Globe',
                    'short_desc' => 'Ultra-fast, responsive corporate websites, web portals, and landing pages designed for engagement.',
                    'full_desc' => 'Stand out from competitors with custom React/Next.js websites featuring interactive GSAP scroll animations, responsive layouts, SEO optimization, and seamless CMS integration.',
                    'features' => ['Custom React & Next.js Website Architecture', 'GSAP & Framer Motion Advanced Scroll Animations', '100/100 Google PageSpeed Performance Optimization', 'Search Engine Optimization (SEO) & OpenGraph Setup', 'Headless CMS (Sanity / Strapi) Integration', 'Responsive Design for Mobile, Tablet & Desktop'],
                    'tech_stack' => ['React', 'Next.js', 'GSAP', 'Framer Motion', 'TailwindCSS'],
                    'metrics' => 'Sub-Second Page Load',
                    'ideal_for' => 'Corporate Brands, Agencies, Professional Services',
                    'sort_order' => 9,
                ],
                [
                    'slug' => 'software-development',
                    'title' => 'Software Development & SaaS',
                    'category' => 'Software & Tech',
                    'icon_name' => 'Code',
                    'short_desc' => 'Full-cycle custom software engineering, cloud microservices, and SaaS platform development.',
                    'full_desc' => 'Transform complex business ideas into robust cloud SaaS products. We handle software architecture, frontend/backend engineering, API microservices, database design, and cloud deployment.',
                    'features' => ['Full-Stack SaaS Product Engineering', 'Microservice Architecture & REST/GraphQL APIs', 'Multi-Tenant Data Architecture & Security', 'Automated CI/CD Pipelines & Cloud Hosting', 'Legacy System Refactoring & Cloud Migration', 'Post-Launch SLA Maintenance & Engineering Support'],
                    'tech_stack' => ['React', 'Node.js', 'Python', 'Go', 'AWS', 'Docker'],
                    'metrics' => '99.9% System Uptime',
                    'ideal_for' => 'Tech Founders, Enterprise Enterprises, SaaS Companies',
                    'sort_order' => 10,
                ],
                [
                    'slug' => 'gym-system',
                    'title' => 'Gym & Fitness Management System',
                    'category' => 'Specialized Management',
                    'icon_name' => 'Activity',
                    'short_desc' => 'All-in-one software for fitness centers, gym membership renewals, gate access control, and trainer schedules.',
                    'full_desc' => 'Manage gym operations effortlessly. Track active membership plans, automate recurring subscription billing, integrate RFID/fingerprint gate access turnstiles, and schedule personal training sessions.',
                    'features' => ['Membership Plan Management & Auto-Renewals', 'Biometric / RFID Gate Access Turnstile Sync', 'Trainer Class Scheduling & Appointment Booking', 'Member Attendance & Workout Tracker Portal', 'POS Storefront for Gym Supplements & Merch', 'Automated SMS & WhatsApp Renewal Reminders'],
                    'tech_stack' => ['React', 'Node.js', 'SQLite/PostgreSQL', 'Twilio API', 'Stripe'],
                    'metrics' => '95% On-Time Membership Renewal',
                    'ideal_for' => 'Gyms, Fitness Clubs, Crossfit Boxes, Wellness Centers',
                    'sort_order' => 11,
                ],
                [
                    'slug' => 'construction-system',
                    'title' => 'Construction Management System',
                    'category' => 'Specialized Management',
                    'icon_name' => 'HardHat',
                    'short_desc' => 'Field and office management platform for construction estimation, site logs, equipment, and contractor bills.',
                    'full_desc' => 'Keep construction projects on schedule and under budget. Monitor daily site logs, track heavy machinery maintenance, manage subcontractor invoices, and visualize project milestone progress.',
                    'features' => ['Project Cost Estimation & Budget Tracking', 'Daily Field Site Logs & Photo Progress Reports', 'Heavy Equipment & Fleet Usage Monitoring', 'Subcontractor Billing, Bids & Payment Approval', 'Material Requisition & Purchase Order Sync', 'Gantt Chart Milestone & Safety Compliance Logs'],
                    'tech_stack' => ['React', 'Node.js', 'PostgreSQL', 'Leaflet Maps', 'AWS S3'],
                    'metrics' => '25% Reduced Project Delays',
                    'ideal_for' => 'General Contractors, Civil Builders, Real Estate Developers',
                    'sort_order' => 12,
                ],
                [
                    'slug' => 'school-system',
                    'title' => 'School & Academy Management System',
                    'category' => 'Specialized Management',
                    'icon_name' => 'GraduationCap',
                    'short_desc' => 'Comprehensive ERP for schools, colleges, and academies handling admissions, gradebooks, fees, and parent portals.',
                    'full_desc' => 'Digitize educational administration. Connect administrators, teachers, students, and parents through a unified portal for online fee payments, gradebook reports, attendance logs, and exam scheduling.',
                    'features' => ['Student Admission & Digital Profile Management', 'Online Fee Collection Engine with Instant Receipts', 'Teacher Gradebook, Report Cards & Exam Planner', 'RFID Student Attendance & Automated Parent SMS', 'Parent-Teacher Mobile Communication Portal', 'Library Book Tracker & School Bus GPS Tracking'],
                    'tech_stack' => ['React', 'Node.js', 'PostgreSQL', 'Firebase', 'PDFKit'],
                    'metrics' => '98% Fee Collection Automation',
                    'ideal_for' => 'K-12 Schools, Colleges, Universities, Coaching Academies',
                    'sort_order' => 13,
                ],
            ];
            foreach ($systems as $item) {
                CmsEcommerceSystem::create($item);
            }
        }

        // 10. Default Media Assets
        if (MediaAsset::count() === 0) {
            $defaults = [
                ['title' => 'Arch IT Official Logo', 'type' => 'image', 'source_type' => 'url', 'url' => '/logo.png', 'alt_text' => 'Arch IT Solution Logo'],
                ['title' => '3D Laptop Showcase', 'type' => 'image', 'source_type' => 'url', 'url' => '/laptop-3d.jpg', 'alt_text' => '3D Laptop Showcase'],
                ['title' => 'ERP & CRM Architecture Background', 'type' => 'image', 'source_type' => 'url', 'url' => '/tech-erp-crm-bg.jpg', 'alt_text' => 'ERP & CRM Architecture'],
                ['title' => 'Fintech Analytics Dashboard', 'type' => 'image', 'source_type' => 'url', 'url' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80', 'alt_text' => 'Fintech Analytics'],
                ['title' => 'Healthcare Portal UI', 'type' => 'image', 'source_type' => 'url', 'url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', 'alt_text' => 'Healthcare Portal'],
                ['title' => 'E-Commerce Storefront', 'type' => 'image', 'source_type' => 'url', 'url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', 'alt_text' => 'E-Commerce Storefront'],
            ];
            foreach ($defaults as $asset) {
                MediaAsset::create($asset);
            }
        }

        // 11. Default Scrolling Media Feed Posts
        if (CmsMediaPost::count() === 0) {
            $posts = [
                [
                    'title' => 'Next-Gen ERP & Analytics Workspace',
                    'description' => 'Unified dashboards, live KPIs, and automated workflows built for scaling enterprises.',
                    'media_type' => 'image',
                    'media_url' => '/laptop-3d.jpg',
                    'badge' => 'Featured Build',
                    'sort_order' => 1,
                ],
                [
                    'title' => 'Enterprise ERP & CRM Architecture',
                    'description' => 'Modular multi-tenant systems connecting sales, billing, inventory, and workforce portals.',
                    'media_type' => 'image',
                    'media_url' => '/tech-erp-crm-bg.jpg',
                    'badge' => 'System Architecture',
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Real-Time Fintech Data Pipelines',
                    'description' => 'Sub-second transaction intelligence and interactive executive reporting.',
                    'media_type' => 'image',
                    'media_url' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
                    'badge' => 'Fintech UI',
                    'sort_order' => 3,
                ],
                [
                    'title' => 'High-Converting E-Commerce Platforms',
                    'description' => 'Headless React & Next.js storefronts engineered for speed and global checkout.',
                    'media_type' => 'image',
                    'media_url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
                    'badge' => 'E-Commerce',
                    'sort_order' => 4,
                ],
            ];
            foreach ($posts as $post) {
                CmsMediaPost::create($post);
            }
        }

        $this->call(TestimonialSeeder::class);
    }
}
