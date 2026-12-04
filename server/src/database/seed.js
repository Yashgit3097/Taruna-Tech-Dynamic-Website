import bcrypt from 'bcryptjs';
import { count } from 'drizzle-orm';
import { db } from './db.js';
import {
  admins,
  siteSettings,
  whyChooseItems,
  services,
  stats,
  countries,
  partners,
  visitorRegions,
  testimonials,
  products,
  courses,
} from './schema/index.js';

export async function seedDatabase() {
  // 1. Seed default admin (admin / 123456)
  const [{ value: adminCount }] = await db.select({ value: count() }).from(admins);
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash('123456', 10);
    await db.insert(admins).values({
      username: 'admin',
      passwordHash,
      role: 'admin',
    });
    console.log('Seeded default admin user (admin / 123456)');
  }

  // 2. Seed site settings
  const [{ value: settingsCount }] = await db.select({ value: count() }).from(siteSettings);
  if (settingsCount === 0) {
    await db.insert(siteSettings).values({
      id: 1,
      brandName: 'TARUNA',
      brandSubtext: 'TECHNOLOGY',
      brandTagline: 'INSPIRING THE INTELLIGENCE',
      logoUrl: '',
      navLinks: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Products', href: '/products' },
        { label: 'Education', href: '/education' },
        { label: 'Global Reach', href: '/#global-reach' },
      ],
      navCtaLabel: 'Contact Us',
      navCtaHref: '/contact',

      heroEyebrow: 'ENTERPRISE SOFTWARE MADE EASY',
      heroTitleLine1: 'Next-generation',
      heroTitleLine2: 'Custom ERP & Software',
      heroTitleGradient: 'For Global Enterprises',
      heroSubtitleBefore: 'Taruna Technology helps businesses',
      heroHighlight1: 'build faster',
      heroSubtitleMid: 'and',
      heroHighlight2: 'scale effortlessly',
      heroSubtitleAfter: 'with custom ERPs, mobile apps, and intelligent AI software.',
      heroCtaLabel: 'Get Free Consultation',
      heroCtaHref: '#consultation',
      heroBgVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-blue-lines-99672-large.mp4',
      heroBgPosterUrl: '',
      heroBottomStat1: '15+ Years Experience',
      heroBottomStat2: '35+ Countries Served',
      heroBadgeText: 'DECADES OF HANDS-ON EXPERTISE • DECADES OF HANDS-ON EXPERTISE • ',

      aboutEyebrow: 'ABOUT TARUNA TECHNOLOGY',
      aboutTitle: 'Innovating the Future with',
      aboutTitleHighlight: 'Cutting-Edge Technology Solutions.',
      aboutPara1:
        'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation. Our innovative technology services help businesses streamline operations, enhance user experience, and stay ahead in today’s fast-paced digital landscape.',
      aboutPara2:
        'Our dedicated team of professionals is committed to delivering innovative and reliable technology services tailored to meet your unique needs. By leveraging the latest in technology and best practices, we help you achieve operational excellence and drive growth, positioning your business for long-term success.',
      aboutCtaLabel: 'LEARN MORE',
      aboutCtaHref: '#services',
      aboutFeatures: [
        {
          icon: 'Target',
          title: 'Personalized Solutions',
          description: 'Tailored to your unique business needs and workflows.',
        },
        {
          icon: 'Zap',
          title: 'Innovative Technology',
          description: 'Leveraging the latest tools to keep you ahead of the curve.',
        },
        {
          icon: 'Users',
          title: 'Expert Team',
          description: 'Seasoned professionals passionate about delivering excellence.',
        },
        {
          icon: 'Globe',
          title: 'Global Reach',
          description: 'Serving clients across India, USA, UK, UAE, Germany & Singapore.',
        },
      ],
      aboutCardFooterTitle: 'Serving the World, One Digital Solution at a Time',
      aboutCardFooterSubtitle: 'Taruna Technology working with worldwide to deliver excellence',

      aboutHeroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-monitor-close-up-1728-large.mp4',
      aboutHeroEyebrow: 'ABOUT TARUNA TECHNOLOGY',
      aboutHeroTitleLine1: 'Innovating the Future',
      aboutHeroTitleGradient: 'with Cutting-Edge',
      aboutHeroTitleLine2: 'Technology.',
      aboutHeroDescription:
        'At Taruna Technology, we specialize in developing advanced solutions that transform industries. Our expertise spans custom software, UX/UI design, and scalable cloud solutions.',
      aboutHeroPills: [
        { icon: 'Award', label: 'Digital Transformation & Custom Software Solutions' },
        { icon: 'Globe', label: '6+ Countries Served' },
        { icon: 'Zap', label: 'Decades of Expertise' },
      ],
      aboutHeroCtaLabel: 'CONTACT US',
      aboutTransformEyebrow: 'DIGITAL TRANSFORMATION & CUSTOM SOFTWARE SOLUTIONS',
      aboutTransformTitle: 'Innovating the Future with',
      aboutTransformTitleHighlight: 'Cutting-Edge Technology Solutions.',
      aboutTransformPara1:
        'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation.',
      aboutTransformPara2:
        'Our dedicated team of professionals is committed to delivering innovative and reliable technology services tailored to meet your unique needs, positioning your business for long-term success.',
      aboutTransformPills: [
        { icon: 'Award', label: 'Digital Transformation & Software Solutions' },
        { icon: 'TrendingUp', label: '1250+ Clients' },
        { icon: 'Globe', label: '6+ Countries' },
        { icon: 'Zap', label: 'Decades of Expertise' },
      ],
      aboutCtaTitle: 'Ready to Build Something Better',
      aboutCtaSubtitle:
        "Get in touch with our team and let's discuss how we can help your business grow.",
      aboutCtaButtonLabel: 'CONTACT US',

      servicesHeroBgVideoUrl: '',
      servicesHeroBadge: 'TARUNATECH SERVICES',
      servicesHeroTitle: 'Comprehensive IT Solutions',
      servicesHeroTitleHighlight: 'Built for Your Business',
      servicesHeroDescription:
        'From custom software development to AI solutions, we deliver end-to-end technology services that transform businesses and drive measurable results.',
      servicesHeroSubnote: 'Enterprise-grade. Scalable. Delivered on time.',
      servicesPerfStat1Value: '500+',
      servicesPerfStat1Label: 'Projects Delivered',
      servicesPerfStat1Sub: '+12% this year',
      servicesPerfStat2Value: '98%',
      servicesPerfStat2Label: 'Client Satisfaction',
      servicesPerfStat2Sub: 'Industry avg 81%',
      servicesPerfRoi: '3.2x ROI avg',
      servicesProcessBadge: 'HOW WE WORK',
      servicesProcessTitle: 'From Idea to Impact,',
      servicesProcessTitleHighlight: 'We Build With You',
      servicesProcessSubtitle:
        'Our proven process combines business understanding, design, technology and continuous support to create solutions that grow with your business.',
      servicesProcessSteps: [
        {
          step: '01',
          tabLabel: 'Discover',
          phaseLabel: 'PHASE 01: INCEPTION & DISCOVERY',
          tags: 'Requirements • Workflow • Goals',
          title: 'Understand Your Business',
          description:
            'We dive deep into your operational processes, pain points, and commercial objectives to blueprint the optimal technology foundation.',
          pillars: [
            { title: 'Requirements Audit', desc: 'Comprehensive study of business logic, stakeholder needs, and operational bottlenecks.' },
            { title: 'Workflow Mapping', desc: 'Diagramming user journeys, role permissions, approval flows, and data handoffs.' },
            { title: 'Goal & KPI Alignment', desc: 'Defining crystal-clear performance benchmarks, milestone dates, and ROI metrics.' },
          ],
          deliverables: [
            'Scope of Work & Requirements Document',
            'Technical Feasibility Assessment',
            'Strategic Project Roadmap',
          ],
        },
        {
          step: '02',
          tabLabel: 'Plan',
          phaseLabel: 'PHASE 02: ARCHITECTURE & PLANNING',
          tags: 'Stack • Database • Milestones',
          title: 'Architect for Scale',
          description:
            'Our engineers design a resilient system architecture, database schema, and sprint plan tailored for long-term growth.',
          pillars: [
            { title: 'System Architecture', desc: 'Selecting cloud-native services, APIs, and security layers built for high availability.' },
            { title: 'Data Modeling', desc: 'Structuring normalized PostgreSQL schemas and fast indexing strategies.' },
            { title: 'Sprint Blueprint', desc: 'Breaking delivery into transparent weekly milestones with clear acceptance criteria.' },
          ],
          deliverables: ['System Architecture Blueprint', 'Database Schema Design', 'Sprint Delivery Schedule'],
        },
        {
          step: '03',
          tabLabel: 'Design',
          phaseLabel: 'PHASE 03: UI/UX & PROTOTYPING',
          tags: 'Wireframes • Design System • UX',
          title: 'Craft Intuitive Experiences',
          description:
            'We transform complex business workflows into clean, modern, and accessible interfaces that users love.',
          pillars: [
            { title: 'Interactive Wireframes', desc: 'Rapid clickable prototypes to validate navigation and user flows early.' },
            { title: 'Visual Design System', desc: 'Consistent typography, dark/light themes, and reusable component libraries.' },
            { title: 'Usability Testing', desc: 'Refining interactions for desktop, tablet, and mobile responsiveness.' },
          ],
          deliverables: ['Interactive Figma Prototype', 'UI Component Library', 'Responsive Design Specs'],
        },
        {
          step: '04',
          tabLabel: 'Develop',
          phaseLabel: 'PHASE 04: AGILE ENGINEERING',
          tags: 'Frontend • Backend • Integrations',
          title: 'Build With Precision',
          description:
            'Full-stack implementation using modern frameworks, clean modular code, automated tests, and continuous integration.',
          pillars: [
            { title: 'Modular Engineering', desc: 'Clean separation of APIs, business services, and reusable UI features.' },
            { title: 'API & AI Integration', desc: 'Seamless connection with ERPs, payment gateways, and intelligent automation.' },
            { title: 'Weekly Demos', desc: 'Live staging builds every sprint so you see real progress continuously.' },
          ],
          deliverables: ['Production-Ready Codebase', 'REST/GraphQL API Suite', 'Staging Environment Access'],
        },
        {
          step: '05',
          tabLabel: 'Test & Launch',
          phaseLabel: 'PHASE 05: QA & DEPLOYMENT',
          tags: 'Security • Performance • Go-Live',
          title: 'Verify & Launch Seamlessly',
          description:
            'Rigorous automated and manual testing ensures zero-downtime deployment, rock-solid security, and peak speed.',
          pillars: [
            { title: 'End-to-End QA', desc: 'Functional, cross-browser, and load testing under real-world traffic.' },
            { title: 'Security Hardening', desc: 'Auth audits, encrypted transport, and role-based access verification.' },
            { title: 'Zero-Downtime Rollout', desc: 'Managed cloud deployment, DNS cutover, and live monitoring setup.' },
          ],
          deliverables: ['QA & Security Sign-Off', 'Cloud Production Deployment', 'Admin Training & Docs'],
        },
        {
          step: '06',
          tabLabel: 'Support',
          phaseLabel: 'PHASE 06: CONTINUOUS GROWTH',
          tags: 'Monitoring • SLA • Enhancements',
          title: 'Scale With Confidence',
          description:
            'Post-launch monitoring, proactive optimization, and dedicated engineering support as your business evolves.',
          pillars: [
            { title: '24/7 Monitoring', desc: 'Real-time uptime alerts, log analytics, and automated backups.' },
            { title: 'Same-Day Resolution', desc: 'Fast SLA-backed issue resolution and dedicated account support.' },
            { title: 'Iterative Upgrades', desc: 'Rolling out new features and AI capabilities as your needs grow.' },
          ],
          deliverables: ['Dedicated SLA Support', 'Monthly Performance Reports', 'Continuous Feature Roadmap'],
        },
      ],
      servicesCtaTitle: 'Not Sure Which Service You Need?',
      servicesCtaSubtitle:
        'Our experts will analyze your business requirements and recommend the perfect solution. Get your consultation today.',
      servicesCtaButtonLabel: 'Get Your Consultation',

      productsHeroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-rotating-planet-earth-in-space-33478-large.mp4',
      productsHeroBadge: 'Our Products & Solutions',
      productsHeroTitle: 'Business Solutions',
      productsHeroTitleHighlight: 'Built for Scale',
      productsHeroDescription:
        'Powerful, ready-to-deploy software solutions designed to streamline operations, boost productivity, and drive growth — from ERP and CRM to custom software, mobile apps, and AI.',
      productsSectionEyebrow: 'WHAT WE BUILD',
      productsSectionTitle: 'Our Core',
      productsSectionTitleHighlight: 'Software Solutions',
      productsCtaTitle: 'Not Sure Which Solution You Need?',
      productsCtaSubtitle:
        'Our experts will analyze your business requirements and recommend the perfect solution. Get your consultation today.',

      eduHeroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-monitor-close-up-1728-large.mp4',
      eduHeroBadge: 'TARUNATECH EDUCATION PLATFORM',
      eduHeroTitleLine1: 'TarunaTech Education —',
      eduHeroTitleGradient: 'Empowering Global',
      eduHeroTitleLine2: 'IT Innovators',
      eduHeroDescription:
        'Get trained by world-class professionals. Master industry-leading technologies. Earn globally recognized certifications.',
      eduHeroSubnote: 'Transform your potential, compete globally, lead the future.',
      eduSectionBadge: 'INDUSTRY-ALIGNED PROGRAMS',
      eduSectionTitle: 'Our',
      eduSectionTitleHighlight: 'Featured Courses',
      eduSectionSubtitle:
        'Comprehensive, hands-on programs designed to make you job-ready from day one. Real projects, real skills, real careers.',
      eduCtaBadge: 'START TODAY',
      eduCtaTitle: 'Start Your Learning Journey',
      eduCtaSubtitle:
        'Join hundreds of students who have transformed their careers with Taruna Technology Education. Real skills, real projects, real results.',

      contactMapEmbedUrl:
        'https://www.google.com/maps?q=Broadway+Empire+Nilamber+Circle+Vadodara+Gujarat+391410&output=embed',
      contactMapLinkUrl:
        'https://www.google.com/maps/search/?api=1&query=Taruna+Technology+Broadway+Empire+Vadodara',
      contactOfficeHours: 'Mon–Sat: 10:00 AM – 7:00 PM',

      whyEyebrow: 'WHY CHOOSE TARUNA TECHNOLOGY',
      whyTitle: 'Empowering Your Vision',
      whyTitleHighlight: 'with Innovation',

      servicesEyebrow: 'BETTER FUTURE WITH INNOVATIVE TECH',
      servicesTitle: 'Explore Our IT Services',
      servicesTitleHighlight: '& Solutions',
      servicesSubtitle:
        'From custom software to AI solutions, we deliver end-to-end technology services that transform businesses and drive measurable results.',

      statsEyebrow: "WHAT WE'VE ACCOMPLISHED",
      statsTitle: 'We pride ourselves on our',
      statsTitleHighlight: 'excellent support and service',

      globalTitle: 'Serving the World, One Digital',
      globalTitleHighlight: 'Solution at a Time',
      globalSubtitle: 'Taruna Technology working with worldwide to deliver excellence',

      partnersEyebrow: 'TRUSTED BY INDUSTRY LEADERS',
      partnersTitle: 'Our Associate Partners',
      partnersSubtitle: 'Proud to collaborate with these innovative companies across industries',

      supportEyebrow: "WHAT WE'VE ACCOMPLISHED",
      supportTitle: 'We pride ourselves on our excellent support and service',
      supportHexagons: [
        { value: '+4.9', star: true, label: 'Customer Satisfaction', gradient: 'from-orange-500 to-pink-600' },
        { value: '+4.9k', star: false, label: 'Active Our Members', gradient: 'from-indigo-500 to-purple-600' },
        { value: '+30%', star: false, label: 'Same Day Resolution', gradient: 'from-fuchsia-500 to-purple-700' },
      ],

      analyticsTitle: 'Global Visitor',
      analyticsTitleHighlight: 'Analytics',
      analyticsSubtitle: 'Visitors from around the world trust Taruna Technology for their IT needs.',
      totalVisitors: 31017,

      testimonialsEyebrow: 'TESTIMONIAL',
      testimonialsTitle: 'What Our Clients',
      testimonialsTitleHighlight: 'Say',

      consultBadge: 'Get Your IT Consultancy!',
      consultTitle: 'Discuss your project idea or business needs',
      consultTitleHighlight: 'with our experts — no obligation.',
      consultSubtitle: 'Looking for the best IT business solution?',
      consultPhone: '+91 91066 10595',
      consultEmail: 'info@tarunatechnology.com',
      consultSideText:
        'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation.',

      footerDescription:
        'Delivering comprehensive IT solutions designed to accelerate business growth. Trusted by companies across 35+ countries worldwide.',
      footerIndiaAddress: '709–710 Broadway Empire, Nilamber Circle, Vasna Bhayli Main Rd, Vadodara, Gujarat 391410',
      footerIndiaPhone: '+91 91066 10595',
      footerUsaAddress: '7575 Bellaire Blvd, Houston, TX 77036, United States',
      footerUsaPhone: '+1 (832) 929-2131',
      footerCopyright: '© 2026 Taruna Technology. All rights reserved.',
      footerTagline: 'INSPIRING THE INTELLIGENCE',
      socialLinks: [
        { platform: 'linkedin', url: 'https://linkedin.com' },
        { platform: 'instagram', url: 'https://instagram.com' },
        { platform: 'facebook', url: 'https://facebook.com' },
      ],
    });
  } else {
    // Backfill newly added Services process steps if empty on existing row
    const [existing] = await db.select().from(siteSettings);
    if (existing) {
      const updatedNav = (existing.navLinks || []).map((link) => {
        const lbl = (link.label || '').trim().toLowerCase();
        if (lbl === 'home') return { ...link, href: '/' };
        if (lbl === 'about') return { ...link, href: '/about' };
        if (lbl === 'services') return { ...link, href: '/services' };
        if (lbl === 'products') return { ...link, href: '/products' };
        if (lbl === 'education') return { ...link, href: '/education' };
        return link;
      });
      await db.update(siteSettings).set({ navLinks: updatedNav });
    }
    if (existing && (!existing.servicesProcessSteps || existing.servicesProcessSteps.length === 0)) {
      await db
        .update(siteSettings)
        .set({
          servicesProcessSteps: [
            {
              step: '01',
              tabLabel: 'Discover',
              phaseLabel: 'PHASE 01: INCEPTION & DISCOVERY',
              tags: 'Requirements • Workflow • Goals',
              title: 'Understand Your Business',
              description:
                'We dive deep into your operational processes, pain points, and commercial objectives to blueprint the optimal technology foundation.',
              pillars: [
                { title: 'Requirements Audit', desc: 'Comprehensive study of business logic, stakeholder needs, and operational bottlenecks.' },
                { title: 'Workflow Mapping', desc: 'Diagramming user journeys, role permissions, approval flows, and data handoffs.' },
                { title: 'Goal & KPI Alignment', desc: 'Defining crystal-clear performance benchmarks, milestone dates, and ROI metrics.' },
              ],
              deliverables: [
                'Scope of Work & Requirements Document',
                'Technical Feasibility Assessment',
                'Strategic Project Roadmap',
              ],
            },
            {
              step: '02',
              tabLabel: 'Plan',
              phaseLabel: 'PHASE 02: ARCHITECTURE & PLANNING',
              tags: 'Stack • Database • Milestones',
              title: 'Architect for Scale',
              description:
                'Our engineers design a resilient system architecture, database schema, and sprint plan tailored for long-term growth.',
              pillars: [
                { title: 'System Architecture', desc: 'Selecting cloud-native services, APIs, and security layers built for high availability.' },
                { title: 'Data Modeling', desc: 'Structuring normalized PostgreSQL schemas and fast indexing strategies.' },
                { title: 'Sprint Blueprint', desc: 'Breaking delivery into transparent weekly milestones with clear acceptance criteria.' },
              ],
              deliverables: ['System Architecture Blueprint', 'Database Schema Design', 'Sprint Delivery Schedule'],
            },
            {
              step: '03',
              tabLabel: 'Design',
              phaseLabel: 'PHASE 03: UI/UX & PROTOTYPING',
              tags: 'Wireframes • Design System • UX',
              title: 'Craft Intuitive Experiences',
              description:
                'We transform complex business workflows into clean, modern, and accessible interfaces that users love.',
              pillars: [
                { title: 'Interactive Wireframes', desc: 'Rapid clickable prototypes to validate navigation and user flows early.' },
                { title: 'Visual Design System', desc: 'Consistent typography, dark/light themes, and reusable component libraries.' },
                { title: 'Usability Testing', desc: 'Refining interactions for desktop, tablet, and mobile responsiveness.' },
              ],
              deliverables: ['Interactive Figma Prototype', 'UI Component Library', 'Responsive Design Specs'],
            },
            {
              step: '04',
              tabLabel: 'Develop',
              phaseLabel: 'PHASE 04: AGILE ENGINEERING',
              tags: 'Frontend • Backend • Integrations',
              title: 'Build With Precision',
              description:
                'Full-stack implementation using modern frameworks, clean modular code, automated tests, and continuous integration.',
              pillars: [
                { title: 'Modular Engineering', desc: 'Clean separation of APIs, business services, and reusable UI features.' },
                { title: 'API & AI Integration', desc: 'Seamless connection with ERPs, payment gateways, and intelligent automation.' },
                { title: 'Weekly Demos', desc: 'Live staging builds every sprint so you see real progress continuously.' },
              ],
              deliverables: ['Production-Ready Codebase', 'REST/GraphQL API Suite', 'Staging Environment Access'],
            },
            {
              step: '05',
              tabLabel: 'Test & Launch',
              phaseLabel: 'PHASE 05: QA & DEPLOYMENT',
              tags: 'Security • Performance • Go-Live',
              title: 'Verify & Launch Seamlessly',
              description:
                'Rigorous automated and manual testing ensures zero-downtime deployment, rock-solid security, and peak speed.',
              pillars: [
                { title: 'End-to-End QA', desc: 'Functional, cross-browser, and load testing under real-world traffic.' },
                { title: 'Security Hardening', desc: 'Auth audits, encrypted transport, and role-based access verification.' },
                { title: 'Zero-Downtime Rollout', desc: 'Managed cloud deployment, DNS cutover, and live monitoring setup.' },
              ],
              deliverables: ['QA & Security Sign-Off', 'Cloud Production Deployment', 'Admin Training & Docs'],
            },
            {
              step: '06',
              tabLabel: 'Support',
              phaseLabel: 'PHASE 06: CONTINUOUS GROWTH',
              tags: 'Monitoring • SLA • Enhancements',
              title: 'Scale With Confidence',
              description:
                'Post-launch monitoring, proactive optimization, and dedicated engineering support as your business evolves.',
              pillars: [
                { title: '24/7 Monitoring', desc: 'Real-time uptime alerts, log analytics, and automated backups.' },
                { title: 'Same-Day Resolution', desc: 'Fast SLA-backed issue resolution and dedicated account support.' },
                { title: 'Iterative Upgrades', desc: 'Rolling out new features and AI capabilities as your needs grow.' },
              ],
              deliverables: ['Dedicated SLA Support', 'Monthly Performance Reports', 'Continuous Feature Roadmap'],
            },
          ],
        });
    }
  }

  // 3. Why Choose Items
  const [{ value: whyCount }] = await db.select({ value: count() }).from(whyChooseItems);
  if (whyCount === 0) {
    await db.insert(whyChooseItems).values([
      {
        numberLabel: '01',
        icon: 'Target',
        title: 'Personalized Solutions:',
        description:
          'We understand that every business is unique. Our team excels in delivering tailored solutions that meet your specific needs and drive your success.',
        sortOrder: 1,
      },
      {
        numberLabel: '02',
        icon: 'Zap',
        title: 'Innovative Technology:',
        description:
          'At the forefront of technological advancements, we leverage the latest tools and frameworks to ensure your business stays ahead of the curve.',
        sortOrder: 2,
      },
      {
        numberLabel: '03',
        icon: 'Users',
        title: 'Expert Team:',
        description:
          'Our team of seasoned professionals brings a wealth of experience and a passion for innovation, ensuring that every project is executed to the highest standards.',
        sortOrder: 3,
      },
    ]);
  }

  // 4. Services
  const [{ value: serviceCount }] = await db.select({ value: count() }).from(services);
  if (serviceCount === 0) {
    await db.insert(services).values([
      {
        title: 'Customized Software',
        description: 'Tailor-made software solutions built to fit your unique business requirements and workflows.',
        icon: 'Code2',
        color: 'purple',
        link: '#consultation',
        sortOrder: 1,
      },
      {
        title: 'Mobile App',
        description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
        icon: 'Smartphone',
        color: 'blue',
        link: '#consultation',
        sortOrder: 2,
      },
      {
        title: 'ERP',
        description: 'Enterprise Resource Planning systems to streamline and integrate all business operations.',
        icon: 'LayoutGrid',
        color: 'pink',
        link: '#consultation',
        sortOrder: 3,
      },
      {
        title: 'CRM',
        description: 'Customer Relationship Management systems to enhance customer engagement and sales.',
        icon: 'Users',
        color: 'emerald',
        link: '#consultation',
        sortOrder: 4,
      },
      {
        title: 'SEO Marketing',
        description: 'Data-driven digital marketing strategies to boost your online presence and drive growth.',
        icon: 'TrendingUp',
        color: 'amber',
        link: '#consultation',
        sortOrder: 5,
      },
      {
        title: 'Web Hosting',
        description: 'Reliable, fast, and secure web hosting solutions for businesses of all sizes.',
        icon: 'Server',
        color: 'cyan',
        link: '#consultation',
        sortOrder: 6,
      },
      {
        title: 'Dynamic Website',
        description: 'Feature-rich dynamic websites with CMS integration and interactive user experiences.',
        icon: 'Globe',
        color: 'violet',
        link: '#consultation',
        sortOrder: 7,
      },
      {
        title: 'Static Website',
        description: 'Fast, secure, and cost-effective static websites for businesses and portfolios.',
        icon: 'Layout',
        color: 'sky',
        link: '#consultation',
        sortOrder: 8,
      },
    ]);
  }

  // 5. Stats
  const [{ value: statsCount }] = await db.select({ value: count() }).from(stats);
  if (statsCount === 0) {
    await db.insert(stats).values([
      { icon: 'Award', value: '1,250+', label: 'Clients Served', sortOrder: 1 },
      { icon: 'Package', value: '870+', label: 'Projects Delivered', sortOrder: 2 },
      { icon: 'RefreshCw', value: '120+', label: 'Active Clients', sortOrder: 3 },
      { icon: 'Globe', value: '35+', label: 'Countries Served', sortOrder: 4 },
    ]);
  }

  // 6. Countries
  const [{ value: countriesCount }] = await db.select({ value: count() }).from(countries);
  if (countriesCount === 0) {
    await db.insert(countries).values([
      { name: 'United States', flagCode: 'us', sortOrder: 1 },
      { name: 'United Kingdom', flagCode: 'gb', sortOrder: 2 },
      { name: 'UAE', flagCode: 'ae', sortOrder: 3 },
      { name: 'Singapore', flagCode: 'sg', sortOrder: 4 },
      { name: 'Germany', flagCode: 'de', sortOrder: 5 },
      { name: 'India', flagCode: 'in', sortOrder: 6 },
      { name: 'Canada', flagCode: 'ca', sortOrder: 7 },
      { name: 'Australia', flagCode: 'au', sortOrder: 8 },
    ]);
  }

  // 7. Partners
  const [{ value: partnersCount }] = await db.select({ value: count() }).from(partners);
  if (partnersCount === 0) {
    await db.insert(partners).values([
      { name: 'Gujarat Hazardwest', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 1 },
      { name: 'Instacook', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 2 },
      { name: 'Krisha Lights', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 3 },
      { name: 'Moonbyte', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 4 },
      { name: 'Nasmah', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 5 },
      { name: 'Nimbus Investment', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 6 },
      { name: 'Spark Surgical & Engg', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 7 },
      { name: 'Omnitrix Technologies', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 8 },
      { name: 'EventLok', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 9 },
      { name: 'Artful Corner', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 10 },
    ]);
  }

  // 8. Visitor Regions
  const [{ value: regionsCount }] = await db.select({ value: count() }).from(visitorRegions);
  if (regionsCount === 0) {
    await db.insert(visitorRegions).values([
      { region: 'Asia', visitorsCount: 7312, percentage: 24, color: '#ec4899', sortOrder: 1 },
      { region: 'Europe', visitorsCount: 9125, percentage: 29, color: '#0ea5e9', sortOrder: 2 },
      { region: 'North America', visitorsCount: 14414, percentage: 46, color: '#10b981', sortOrder: 3 },
      { region: 'South America', visitorsCount: 166, percentage: 1, color: '#f43f5e', sortOrder: 4 },
    ]);
  }

  // 9. Testimonials
  const [{ value: testCount }] = await db.select({ value: count() }).from(testimonials);
  if (testCount === 0) {
    await db.insert(testimonials).values([
      {
        quote:
          '“The team at Taruna Technology provided exceptional support and delivered a top-notch customized software solution that met all our requirements.”',
        authorName: 'Sneha Patel',
        authorRole: 'Marketing Manager',
        initials: 'SP',
        rating: 5,
        sortOrder: 1,
      },
      {
        quote:
          '“Our new website, developed by Taruna Technology, has greatly enhanced our online presence and customer engagement. Highly recommend their services!”',
        authorName: 'Arvind Patel',
        authorRole: 'Business Owner',
        initials: 'AP',
        rating: 5,
        sortOrder: 2,
      },
      {
        quote:
          '“The custom software solution provided by Taruna Technology seamlessly integrated with our existing systems and improved our operational efficiency.”',
        authorName: 'Anita Desai',
        authorRole: 'CTO',
        initials: 'AD',
        rating: 5,
        sortOrder: 3,
      },
      {
        quote:
          '“Taruna Technology transformed our legacy ERP into a fast, cloud-native platform. Their communication and delivery speed are unmatched.”',
        authorName: 'Rahul Mehta',
        authorRole: 'Operations Director',
        initials: 'RM',
        rating: 5,
        sortOrder: 4,
      },
    ]);
  }

  // 10. Products
  const [{ value: productsCount }] = await db.select({ value: count() }).from(products);
  if (productsCount === 0) {
    await db.insert(products).values([
      {
        title: 'ERP Solutions',
        badge: 'Most Popular',
        subtitle: 'Enterprise Resource Planning',
        description:
          'Enterprise Resource Planning systems to streamline and integrate all business operations. Our ERP solutions connect finance, HR, inventory, procurement, and operations into one unified platform for real-time visibility and control.',
        icon: 'LayoutGrid',
        color: 'purple',
        features: [
          'Financial Management & Accounting',
          'Human Resource Management',
          'Inventory & Warehouse Management',
          'Purchase & Procurement',
          'Sales & Distribution',
          'Production Planning',
          'Quality Management',
          'Business Intelligence & Reporting',
        ],
        sortOrder: 1,
      },
      {
        title: 'CRM Solutions',
        badge: '',
        subtitle: 'Customer Relationship Management',
        description:
          'Customer Relationship Management systems to enhance customer engagement and sales. Our CRM solutions help businesses manage leads, automate sales processes, and deliver exceptional customer experiences.',
        icon: 'Users',
        color: 'pink',
        features: [
          'Lead & Contact Management',
          'Sales Pipeline Tracking',
          'Email & Communication Tracking',
          'Customer Support Management',
          'Marketing Automation',
          'Analytics Dashboard',
          'Mobile Access',
          'Third-Party Integrations',
        ],
        sortOrder: 2,
      },
      {
        title: 'Customized Software',
        badge: '',
        subtitle: 'Bespoke Software Development',
        description:
          'Tailor-made software solutions built to fit your unique business requirements and workflows. We design and develop custom applications from the ground up, ensuring every feature aligns precisely with your operational needs.',
        icon: 'Code2',
        color: 'blue',
        features: [
          'Requirements Analysis & Planning',
          'Custom UI/UX Design',
          'Scalable Architecture',
          'API Development & Integration',
          'Database Design & Optimization',
          'Quality Assurance & Testing',
          'Deployment & Cloud Hosting',
          'Ongoing Maintenance & Support',
        ],
        sortOrder: 3,
      },
      {
        title: 'Billing System',
        badge: '',
        subtitle: 'Invoice & Payment Management',
        description:
          'Generate, manage, and track invoices, payments, and billing operations efficiently. Our billing system automates invoice creation, payment tracking, and financial reporting — helping businesses streamline their revenue operations.',
        icon: 'LayoutGrid',
        color: 'amber',
        features: [
          'Automated Invoice Generation',
          'Payment Gateway Integration',
          'Multi-Currency Support',
          'Recurring Billing & Subscriptions',
          'Payment Tracking & Reminders',
          'Tax Calculation & Compliance',
          'Expense Management',
          'Financial Reports & Analytics',
        ],
        sortOrder: 4,
      },
      {
        title: 'Dynamic Website',
        badge: '',
        subtitle: 'Web Development',
        description:
          'Feature-rich dynamic websites with CMS integration and interactive user experiences. Our dynamic websites are built for performance, scalability, and ease of management — giving your business a powerful online presence.',
        icon: 'Globe',
        color: 'cyan',
        features: [
          'Custom Design & Development',
          'CMS Integration',
          'Responsive & Mobile-First',
          'SEO-Optimized Structure',
          'E-Commerce Capabilities',
          'Fast Loading Performance',
          'Security & SSL',
          'Analytics Integration',
        ],
        sortOrder: 5,
      },
    ]);
  }

  // 11. Courses
  const [{ value: coursesCount }] = await db.select({ value: count() }).from(courses);
  if (coursesCount === 0) {
    await db.insert(courses).values([
      {
        title: 'Full Stack / MERN',
        badge: 'Most Popular',
        description: 'Build end-to-end web apps with MongoDB, Express, React & Node.js.',
        duration: '3 Months',
        level: 'Beginner Friendly',
        icon: 'Code2',
        color: 'purple',
        tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
        sortOrder: 1,
      },
      {
        title: 'AI/ML',
        badge: 'Hot',
        description: 'Master machine learning, neural networks, and AI model deployment.',
        duration: '3 Months',
        level: 'Intermediate Level',
        icon: 'Sparkles',
        color: 'violet',
        tags: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn'],
        sortOrder: 2,
      },
      {
        title: 'Mobile App Dev',
        badge: '',
        description: 'Create cross-platform apps with React Native & Flutter.',
        duration: '3 Months',
        level: 'Beginner Friendly',
        icon: 'Smartphone',
        color: 'blue',
        tags: ['React Native', 'Flutter', 'Firebase', 'Dart'],
        sortOrder: 3,
      },
      {
        title: 'Frontend Development',
        badge: '',
        description: 'Master HTML, CSS, JavaScript, and modern frameworks.',
        duration: '3 Months',
        level: 'Beginner Friendly',
        icon: 'Globe',
        color: 'cyan',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
        sortOrder: 4,
      },
      {
        title: 'Backend Development',
        badge: '',
        description: 'Architect scalable APIs, microservices, and PostgreSQL databases.',
        duration: '3 Months',
        level: 'Beginner Friendly',
        icon: 'Zap',
        color: 'emerald',
        tags: ['Node.js', 'PostgreSQL', 'Drizzle ORM', 'REST APIs'],
        sortOrder: 5,
      },
      {
        title: 'React.js',
        badge: 'Trending',
        description: 'Build fast, reactive single-page applications with modern React.',
        duration: '2 Months',
        level: 'Beginner Friendly',
        icon: 'Code2',
        color: 'sky',
        tags: ['React 19', 'Hooks', 'Router', 'State Management'],
        sortOrder: 6,
      },
      {
        title: 'Data Analysis',
        badge: '',
        description: 'Turn raw data into actionable insights with Python, SQL & BI.',
        duration: '3 Months',
        level: 'Beginner Friendly',
        icon: 'TrendingUp',
        color: 'amber',
        tags: ['Python', 'Pandas', 'SQL', 'Power BI'],
        sortOrder: 7,
      },
      {
        title: 'UI / UX Design',
        badge: '',
        description: 'Design stunning, user-centered interfaces and interactive prototypes.',
        duration: '2 Months',
        level: 'Beginner Friendly',
        icon: 'Layout',
        color: 'pink',
        tags: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping'],
        sortOrder: 8,
      },
    ]);
  }
}
