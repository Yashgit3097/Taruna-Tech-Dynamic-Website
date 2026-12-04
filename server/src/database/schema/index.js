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
