import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import {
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
} from '../../../database/schema/index.js';

const RESOURCE_TABLES = {
  'why-choose': whyChooseItems,
  services,
  stats,
  countries,
  partners,
  'visitor-regions': visitorRegions,
  testimonials,
  products,
  courses,
};

export const contentRepository = {
  getTable(resource) {
    return RESOURCE_TABLES[resource] || null;
  },

  async getAllContent() {
    const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1));
    const [
      whyList,
      servicesList,
      statsList,
      countriesList,
      partnersList,
      regionsList,
      testimonialsList,
      productsList,
      coursesList,
    ] = await Promise.all([
      db.select().from(whyChooseItems).orderBy(asc(whyChooseItems.sortOrder), asc(whyChooseItems.id)),
      db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id)),
      db.select().from(stats).orderBy(asc(stats.sortOrder), asc(stats.id)),
      db.select().from(countries).orderBy(asc(countries.sortOrder), asc(countries.id)),
      db.select().from(partners).orderBy(asc(partners.sortOrder), asc(partners.id)),
      db.select().from(visitorRegions).orderBy(asc(visitorRegions.sortOrder), asc(visitorRegions.id)),
      db.select().from(testimonials).orderBy(asc(testimonials.sortOrder), asc(testimonials.id)),
      db.select().from(products).orderBy(asc(products.sortOrder), asc(products.id)),
      db.select().from(courses).orderBy(asc(courses.sortOrder), asc(courses.id)),
    ]);

    return {
      settings: settings || null,
      whyChoose: whyList,
      services: servicesList,
      stats: statsList,
      countries: countriesList,
      partners: partnersList,
      visitorRegions: regionsList,
      testimonials: testimonialsList,
      products: productsList,
      courses: coursesList,
    };
  },

  async updateSettings(payload) {
    const [updated] = await db
      .update(siteSettings)
      .set({ ...payload, updatedAt: new Date() })
      .where(eq(siteSettings.id, 1))
      .returning();
    return updated;
  },

  async createItem(table, payload) {
    const [created] = await db.insert(table).values(payload).returning();
    return created;
  },

  async updateItem(table, id, payload) {
    const [updated] = await db.update(table).set(payload).where(eq(table.id, id)).returning();
    return updated;
  },

  async deleteItem(table, id) {
    await db.delete(table).where(eq(table.id, id));
  },
};
