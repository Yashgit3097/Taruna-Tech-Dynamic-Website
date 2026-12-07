# Database Execution Flow

Let's trace what happens at the database layer when an admin saves a new Partner in `AdminDashboardPage`:

1. `homeRepository.createItem(partners, payload)` (`server/src/modules/home/repositories/homeRepository.js`) calls:
   ```js
   const [created] = await db.insert(partners).values(payload).returning();
   ```
2. **Drizzle ORM** compiles that into a parameterized PostgreSQL statement:
   ```sql
   INSERT INTO "partners" ("name", "logo_url", "website_url", "row_group", "sort_order")
   VALUES ($1, $2, $3, $4, $5)
   RETURNING "id", "name", "logo_url", "website_url", "row_group", "sort_order";
   ```
3. **`pg.Pool` (`server/src/database/db.js`)** borrows an idle connection from the pool (max 20) to local PostgreSQL `127.0.0.1:5432/taruna_tech`.
4. **PostgreSQL** generates the next `id` from `partners_id_seq`, writes the row to disk, and returns the inserted row.
5. **`pg.Pool`** releases the connection back to the pool, and Drizzle maps `logo_url` → `logoUrl`, `row_group` → `rowGroup` back to JavaScript camelCase.

---

**Previous:** [Queries and CRUD Operations](./QUERIES-AND-CRUD-OPERATIONS.md) | **Next:** [Chapter 5 — End-to-End Flows](../05-END-TO-END-FLOWS/README.md)
