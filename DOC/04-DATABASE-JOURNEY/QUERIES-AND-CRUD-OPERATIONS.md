# Queries and CRUD Operations

Every database query in this codebase lives inside a `*Repository.js` file (`server/src/modules/*/repositories/`). Let's see the exact Drizzle patterns used across your project.

---

## 1. Parallel Reads (`Promise.all`)
In `homeRepository.getPageData()` (`server/src/modules/home/repositories/homeRepository.js`):
Instead of awaiting 8 queries one after another, it runs all 8 simultaneously using `Promise.all(...)`:
```js
const [[settings], whyChoose, servicesList, statsList, countriesList, partnersList, visitorRegionsList, testimonialsList] =
  await Promise.all([
    db.select().from(homeSettings).where(eq(homeSettings.id, 1)),
    db.select().from(whyChooseItems).orderBy(asc(whyChooseItems.sortOrder), asc(whyChooseItems.id)),
    // ...
  ]);
```

---

## 2. Partial Settings Updates (`PATCH`)
```js
const [updated] = await db
  .update(homeSettings)
  .set({ ...patch, updatedAt: new Date() })
  .where(eq(homeSettings.id, 1))
  .returning();
```
Notice `.returning()`—PostgreSQL returns the updated row immediately in the same round-trip so the API doesn't need a second `SELECT`.

---

## 3. Collection CRUD (`insert`, `update`, `delete`)
- **Create**: `db.insert(table).values(payload).returning()`
- **Update**: `db.update(table).set(payload).where(eq(table.id, id)).returning()`
- **Delete**: `db.delete(table).where(eq(table.id, id))`

---

**Previous:** [Table Relationships](./TABLE-RELATIONSHIPS.md) | **Next:** [Database Execution Flow](./DATABASE-EXECUTION-FLOW.md)
