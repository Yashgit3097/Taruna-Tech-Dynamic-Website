# Architecture Diagrams

## 1. End-to-End Mutation + Real-Time Sync Flow

```mermaid
flowchart LR
    Admin["AdminDashboardPage"] -->|"1. diffPatch()"| Fetch["apiClient.js (PATCH + JWT)"]
    Fetch -->|"2. HTTP"| Express["Express app.js"]
    Express -->|"3. Verify JWT"| Auth["requireAuth"]
    Auth -->|"4. Whitelist"| Service["*Service.js (buildPartialPatch)"]
    Service -->|"5. Drizzle UPDATE"| PG[("PostgreSQL (taruna_tech)")]
    PG -->|"6. RETURNING *"| Express
    Express -->|"7. res.on('finish') 2xx"| Socket["Socket.IO emit('cms:updated')"]
    Socket -->|"8. WebSocket"| Client["useRealtimeSync()"]
    Client -->|"9. invalidateQueries()"| RQ["React Query Cache -> UI Re-render"]
```

---

## 2. Career PDF Resume Lifecycle

```mermaid
flowchart TD
    Apply["CareerApplyModal (PDF upload)"] --> Multer["uploadResumePdf (10MB memoryStorage)"]
    Multer --> Check["careersService: verify %PDF- header"]
    Check --> Gzip["zlib.gzip(level 9) -> uploads/resume/*.pdf.gz"]
    Gzip --> DB["INSERT INTO career_applications"]
    DB --> Review["Admin marks reviewed/shortlisted/rejected"]
    Review --> Expire["Set resume_expires_at = +30 days"]
    Expire --> Cron["6-hour setInterval cleanupExpiredResumes()"]
    Cron --> Unlink["Unlink file + set resume_deleted_at"]
```

---

**Previous:** [Database Reference](./DATABASE-REFERENCE.md) | **Back to Start:** [Master Table of Contents](../00-START-HERE/README.md)
