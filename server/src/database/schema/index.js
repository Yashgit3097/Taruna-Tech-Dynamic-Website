import {
  pgTable,
  serial,
  text,
  integer,
  jsonb,
  timestamp,
} from 'drizzle-orm/pg-core';

export const admins = pgTable('admins', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').notNull().default('admin'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteSettings = pgTable('site_settings', {
  id: integer('id').primaryKey().default(1),
  // Brand & Navbar
  brandName: text('brand_name').notNull(),
  brandSubtext: text('brand_subtext').notNull(),
  brandTagline: text('brand_tagline').notNull(),
  logoUrl: text('logo_url').default(''),
  navLinks: jsonb('nav_links').notNull(),
  navCtaLabel: text('nav_cta_label').notNull(),
  navCtaHref: text('nav_cta_href').notNull(),

  // Hero Section
  heroEyebrow: text('hero_eyebrow').notNull(),
  heroTitleLine1: text('hero_title_line1').notNull(),
  heroTitleLine2: text('hero_title_line2').notNull(),
  heroTitleGradient: text('hero_title_gradient').notNull(),
  heroSubtitleBefore: text('hero_subtitle_before').notNull(),
  heroHighlight1: text('hero_highlight1').notNull(),
  heroSubtitleMid: text('hero_subtitle_mid').notNull(),
  heroHighlight2: text('hero_highlight2').notNull(),
  heroSubtitleAfter: text('hero_subtitle_after').notNull(),
  heroCtaLabel: text('hero_cta_label').notNull(),
  heroCtaHref: text('hero_cta_href').notNull(),
  heroBgVideoUrl: text('hero_bg_video_url').notNull(),
  heroBgPosterUrl: text('hero_bg_poster_url').default(''),
  heroBottomStat1: text('hero_bottom_stat1').notNull(),
  heroBottomStat2: text('hero_bottom_stat2').notNull(),
  heroBadgeText: text('hero_badge_text').notNull(),

  // About Section
  aboutEyebrow: text('about_eyebrow').notNull(),
  aboutTitle: text('about_title').notNull(),
  aboutTitleHighlight: text('about_title_highlight').notNull(),
  aboutPara1: text('about_para1').notNull(),
  aboutPara2: text('about_para2').notNull(),
  aboutCtaLabel: text('about_cta_label').notNull(),
  aboutCtaHref: text('about_cta_href').notNull(),
  aboutFeatures: jsonb('about_features').notNull(),
  aboutCardFooterTitle: text('about_card_footer_title').notNull(),
  aboutCardFooterSubtitle: text('about_card_footer_subtitle').notNull(),

  // Dedicated About Page
  aboutHeroBgVideoUrl: text('about_hero_bg_video_url').default(''),
  aboutHeroEyebrow: text('about_hero_eyebrow').default('ABOUT TARUNA TECHNOLOGY'),
  aboutHeroTitleLine1: text('about_hero_title_line1').default('Innovating the Future'),
  aboutHeroTitleGradient: text('about_hero_title_gradient').default('with Cutting-Edge'),
  aboutHeroTitleLine2: text('about_hero_title_line2').default('Technology.'),
  aboutHeroDescription: text('about_hero_description').default(
    'At Taruna Technology, we specialize in developing advanced solutions that transform industries. Our expertise spans custom software, UX/UI design, and scalable cloud solutions.'
  ),
  aboutHeroPills: jsonb('about_hero_pills').default([
    { icon: 'Award', label: 'Digital Transformation & Custom Software Solutions' },
    { icon: 'Globe', label: '6+ Countries Served' },
    { icon: 'Zap', label: 'Decades of Expertise' },
  ]),
  aboutHeroCtaLabel: text('about_hero_cta_label').default('CONTACT US'),
  aboutTransformEyebrow: text('about_transform_eyebrow').default(
    'DIGITAL TRANSFORMATION & CUSTOM SOFTWARE SOLUTIONS'
  ),
  aboutTransformTitle: text('about_transform_title').default('Innovating the Future with'),
  aboutTransformTitleHighlight: text('about_transform_title_highlight').default(
    'Cutting-Edge Technology Solutions.'
  ),
  aboutTransformPara1: text('about_transform_para1').default(
    'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation.'
  ),
  aboutTransformPara2: text('about_transform_para2').default(
    'Our dedicated team of professionals is committed to delivering innovative and reliable technology services tailored to meet your unique needs, positioning your business for long-term success.'
  ),
  aboutTransformPills: jsonb('about_transform_pills').default([
    { icon: 'Award', label: 'Digital Transformation & Software Solutions' },
    { icon: 'TrendingUp', label: '1250+ Clients' },
    { icon: 'Globe', label: '6+ Countries' },
    { icon: 'Zap', label: 'Decades of Expertise' },
  ]),
  aboutCtaTitle: text('about_cta_title').default('Ready to Build Something Better'),
  aboutCtaSubtitle: text('about_cta_subtitle').default(
    "Get in touch with our team and let's discuss how we can help your business grow."
  ),
  aboutCtaButtonLabel: text('about_cta_button_label').default('CONTACT US'),

  // Dedicated Services Page
  servicesHeroBgVideoUrl: text('services_hero_bg_video_url').default(''),
  servicesHeroBadge: text('services_hero_badge').default('TARUNATECH SERVICES'),
  servicesHeroTitle: text('services_hero_title').default('Comprehensive IT Solutions'),
  servicesHeroTitleHighlight: text('services_hero_title_highlight').default('Built for Your Business'),
  servicesHeroDescription: text('services_hero_description').default(
    'From custom software development to AI solutions, we deliver end-to-end technology services that transform businesses and drive measurable results.'
  ),
  servicesHeroSubnote: text('services_hero_subnote').default('Enterprise-grade. Scalable. Delivered on time.'),
  servicesPerfStat1Value: text('services_perf_stat1_value').default('500+'),
  servicesPerfStat1Label: text('services_perf_stat1_label').default('Projects Delivered'),
  servicesPerfStat1Sub: text('services_perf_stat1_sub').default('+12% this year'),
  servicesPerfStat2Value: text('services_perf_stat2_value').default('98%'),
  servicesPerfStat2Label: text('services_perf_stat2_label').default('Client Satisfaction'),
  servicesPerfStat2Sub: text('services_perf_stat2_sub').default('Industry avg 81%'),
  servicesPerfRoi: text('services_perf_roi').default('3.2x ROI avg'),
  servicesProcessBadge: text('services_process_badge').default('HOW WE WORK'),
  servicesProcessTitle: text('services_process_title').default('From Idea to Impact,'),
  servicesProcessTitleHighlight: text('services_process_title_highlight').default('We Build With You'),
  servicesProcessSubtitle: text('services_process_subtitle').default(
    'Our proven process combines business understanding, design, technology and continuous support to create solutions that grow with your business.'
  ),
  servicesProcessSteps: jsonb('services_process_steps').default([]),
  servicesCtaTitle: text('services_cta_title').default('Not Sure Which Service You Need?'),
  servicesCtaSubtitle: text('services_cta_subtitle').default(
    'Our experts will analyze your business requirements and recommend the perfect solution. Get your consultation today.'
  ),
  servicesCtaButtonLabel: text('services_cta_button_label').default('Get Your Consultation'),

  // Dedicated Products Page
  productsHeroBgVideoUrl: text('products_hero_bg_video_url').default(''),
  productsHeroBadge: text('products_hero_badge').default('Our Products & Solutions'),
  productsHeroTitle: text('products_hero_title').default('Business Solutions'),
  productsHeroTitleHighlight: text('products_hero_title_highlight').default('Built for Scale'),
  productsHeroDescription: text('products_hero_description').default(
    'Powerful, ready-to-deploy software solutions designed to streamline operations, boost productivity, and drive growth — from ERP and CRM to custom software, mobile apps, and AI.'
  ),
  productsSectionEyebrow: text('products_section_eyebrow').default('WHAT WE BUILD'),
  productsSectionTitle: text('products_section_title').default('Our Core'),
  productsSectionTitleHighlight: text('products_section_title_highlight').default('Software Solutions'),
  productsCtaTitle: text('products_cta_title').default('Not Sure Which Solution You Need?'),
  productsCtaSubtitle: text('products_cta_subtitle').default(
    'Our experts will analyze your business requirements and recommend the perfect solution. Get your consultation today.'
  ),

  // Dedicated Education Page
  eduHeroBgVideoUrl: text('edu_hero_bg_video_url').default(''),
  eduHeroBadge: text('edu_hero_badge').default('TARUNATECH EDUCATION PLATFORM'),
  eduHeroTitleLine1: text('edu_hero_title_line1').default('TarunaTech Education —'),
  eduHeroTitleGradient: text('edu_hero_title_gradient').default('Empowering Global'),
  eduHeroTitleLine2: text('edu_hero_title_line2').default('IT Innovators'),
  eduHeroDescription: text('edu_hero_description').default(
    'Get trained by world-class professionals. Master industry-leading technologies. Earn globally recognized certifications.'
  ),
  eduHeroSubnote: text('edu_hero_subnote').default(
    'Transform your potential, compete globally, lead the future.'
  ),
  eduSectionBadge: text('edu_section_badge').default('INDUSTRY-ALIGNED PROGRAMS'),
  eduSectionTitle: text('edu_section_title').default('Our'),
  eduSectionTitleHighlight: text('edu_section_title_highlight').default('Featured Courses'),
  eduSectionSubtitle: text('edu_section_subtitle').default(
    'Comprehensive, hands-on programs designed to make you job-ready from day one. Real projects, real skills, real careers.'
  ),
  eduCtaBadge: text('edu_cta_badge').default('START TODAY'),
  eduCtaTitle: text('edu_cta_title').default('Start Your Learning Journey'),
  eduCtaSubtitle: text('edu_cta_subtitle').default(
    'Join hundreds of students who have transformed their careers with Taruna Technology Education. Real skills, real projects, real results.'
  ),

  // Dedicated Contact Page
  contactMapEmbedUrl: text('contact_map_embed_url').default(
    'https://www.google.com/maps?q=Broadway+Empire+Nilamber+Circle+Vadodara+Gujarat+391410&output=embed'
  ),
  contactMapLinkUrl: text('contact_map_link_url').default(
    'https://www.google.com/maps/search/?api=1&query=Taruna+Technology+Broadway+Empire+Vadodara'
  ),
  contactOfficeHours: text('contact_office_hours').default('Mon–Sat: 10:00 AM – 7:00 PM'),

  // Why Choose Section
  whyEyebrow: text('why_eyebrow').notNull(),
  whyTitle: text('why_title').notNull(),
  whyTitleHighlight: text('why_title_highlight').notNull(),

  // Services Section
  servicesEyebrow: text('services_eyebrow').notNull(),
  servicesTitle: text('services_title').notNull(),
  servicesTitleHighlight: text('services_title_highlight').notNull(),
  servicesSubtitle: text('services_subtitle').notNull(),

  // Stats Section
  statsEyebrow: text('stats_eyebrow').notNull(),
  statsTitle: text('stats_title').notNull(),
  statsTitleHighlight: text('stats_title_highlight').notNull(),

  // Global Reach Section
  globalTitle: text('global_title').notNull(),
  globalTitleHighlight: text('global_title_highlight').notNull(),
  globalSubtitle: text('global_subtitle').notNull(),

  // Partners Section
  partnersEyebrow: text('partners_eyebrow').notNull(),
  partnersTitle: text('partners_title').notNull(),
  partnersSubtitle: text('partners_subtitle').notNull(),

  // Support Hexagons Section
  supportEyebrow: text('support_eyebrow').notNull(),
  supportTitle: text('support_title').notNull(),
  supportHexagons: jsonb('support_hexagons').notNull(),

  // Visitor Analytics Section
  analyticsTitle: text('analytics_title').notNull(),
  analyticsTitleHighlight: text('analytics_title_highlight').notNull(),
  analyticsSubtitle: text('analytics_subtitle').notNull(),
  totalVisitors: integer('total_visitors').notNull(),

  // Testimonials Section
  testimonialsEyebrow: text('testimonials_eyebrow').notNull(),
  testimonialsTitle: text('testimonials_title').notNull(),
  testimonialsTitleHighlight: text('testimonials_title_highlight').notNull(),

  // Consultation Section
  consultBadge: text('consult_badge').notNull(),
  consultTitle: text('consult_title').notNull(),
  consultTitleHighlight: text('consult_title_highlight').notNull(),
  consultSubtitle: text('consult_subtitle').notNull(),
  consultPhone: text('consult_phone').notNull(),
  consultEmail: text('consult_email').notNull(),
  consultSideText: text('consult_side_text').notNull(),

  // Footer
  footerDescription: text('footer_description').notNull(),
  footerIndiaAddress: text('footer_india_address').notNull(),
  footerIndiaPhone: text('footer_india_phone').notNull(),
  footerUsaAddress: text('footer_usa_address').notNull(),
  footerUsaPhone: text('footer_usa_phone').notNull(),
  footerCopyright: text('footer_copyright').notNull(),
  footerTagline: text('footer_tagline').notNull(),
  socialLinks: jsonb('social_links').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const whyChooseItems = pgTable('why_choose_items', {
  id: serial('id').primaryKey(),
  numberLabel: text('number_label').notNull(),
  icon: text('icon').notNull(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull(),
  color: text('color').notNull().default('purple'),
  link: text('link').notNull().default('#consultation'),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const stats = pgTable('stats', {
  id: serial('id').primaryKey(),
  icon: text('icon').notNull(),
  value: text('value').notNull(),
  label: text('label').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const countries = pgTable('countries', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  flagCode: text('flag_code').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const partners = pgTable('partners', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  logoUrl: text('logo_url').default(''),
  websiteUrl: text('website_url').default('#'),
  rowGroup: integer('row_group').notNull().default(1),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const visitorRegions = pgTable('visitor_regions', {
  id: serial('id').primaryKey(),
  region: text('region').notNull(),
  visitorsCount: integer('visitors_count').notNull(),
  percentage: integer('percentage').notNull(),
  color: text('color').notNull().default('#ec4899'),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  quote: text('quote').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role').notNull(),
  initials: text('initials').notNull(),
  rating: integer('rating').notNull().default(5),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const consultations = pgTable('consultations', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').default(''),
  service: text('service').default(''),
  message: text('message').default(''),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  badge: text('badge').default(''),
  subtitle: text('subtitle').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull().default('LayoutGrid'),
  color: text('color').notNull().default('purple'),
  features: jsonb('features').notNull().default([]),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const demoRequests = pgTable('demo_requests', {
  id: serial('id').primaryKey(),
  productName: text('product_name').notNull(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  companyName: text('company_name').default(''),
  message: text('message').default(''),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  badge: text('badge').default(''),
  description: text('description').notNull(),
  duration: text('duration').notNull().default('3 Months'),
  level: text('level').notNull().default('Beginner Friendly'),
  icon: text('icon').notNull().default('Code2'),
  color: text('color').notNull().default('purple'),
  tags: jsonb('tags').notNull().default([]),
  sortOrder: integer('sort_order').notNull().default(0),
});
