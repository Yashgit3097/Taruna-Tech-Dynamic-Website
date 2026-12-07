# Chapter 5: End-to-End Flows

Now that you understand the Frontend, Backend, and Database individually, let's connect all three together! Each document in this chapter tells the **complete story** of a real user action from the React button click all the way down to PostgreSQL and back to the UI.

---

## Documents in This Chapter

1. [User Request Lifecycle](./USER-REQUEST-LIFECYCLE.md) — Opening `/` from URL entry to painted UI.
2. [Login and Authentication Flow](./LOGIN-AND-REGISTRATION-FLOW.md) — Admin sign-in, JWT storage, and `ProtectedRoute` verification *(note: public registration does not exist; only seeded admin login & password change)*.
3. [Create Data Flow](./CREATE-DATA-FLOW.md) — Adding a new item or submitting a PDF job application.
4. [Read Data Flow](./READ-DATA-FLOW.md) — Loading public pages and Admin Dashboard tabs.
5. [Update Data Flow](./UPDATE-DATA-FLOW.md) — Partial `PATCH` updates with `diffPatch` and `buildPartialPatch`.
6. [Delete Data Flow](./DELETE-DATA-FLOW.md) — Deleting items and cleaning up uploaded files/resumes.
7. [Realtime Communication](./REALTIME-COMMUNICATION.md) — How Socket.IO keeps all open tabs synchronized.

---

**Previous:** [Chapter 4 — Database Execution Flow](../04-DATABASE-JOURNEY/DATABASE-EXECUTION-FLOW.md) | **Next:** [User Request Lifecycle](./USER-REQUEST-LIFECYCLE.md)
