-- Indexes for the queries that scanned whole tables (D1 free plan: 5,000,000 rows read per day; the alert came on 2026-12-01 after
-- the group pages, the state pages and a crawl of ~700 new URLs). Event had indexes on cityId and eventDate only, so every group
-- page read all ~5,500 events to find its own; the per-status counts read every club, teacher and event.
CREATE INDEX IF NOT EXISTS "Event_clubId_eventDate_idx" ON "Event" ("clubId", "eventDate");
CREATE INDEX IF NOT EXISTS "Event_instructorId_eventDate_idx" ON "Event" ("instructorId", "eventDate");
CREATE INDEX IF NOT EXISTS "Event_status_eventDate_cityId_idx" ON "Event" ("status", "eventDate", "cityId");
CREATE INDEX IF NOT EXISTS "Club_status_cityId_updatedAt_idx" ON "Club" ("status", "cityId", "updatedAt");
CREATE INDEX IF NOT EXISTS "Instructor_status_cityId_updatedAt_idx" ON "Instructor" ("status", "cityId", "updatedAt");
CREATE INDEX IF NOT EXISTS "City_state_idx" ON "City" ("state");
