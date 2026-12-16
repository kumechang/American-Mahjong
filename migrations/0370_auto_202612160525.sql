-- Automatic import 2026-12-16 (sites-2026-12-16-0448). Written by scripts/auto-import.mjs; see docs/PROJECT_STATUS.md.
-- Own websites found by search (scripts/find-sites.mjs); scripts/verify-owners.mjs reads them next
UPDATE "Instructor" SET "website" = 'https://classic-mahjong.com', "updatedAt" = CURRENT_TIMESTAMP WHERE "slug" = 'boca-raton-mahjong-lessons-east-to-west-boca-raton' AND "status" = 'NEEDS_REVIEW' AND ("website" IS NULL OR "website" = ''); -- Mahjong Lessons East To West Boca Raton (Boca Raton, FL)
UPDATE "Club" SET "website" = 'https://www.avimor.com/avimor-community', "updatedAt" = CURRENT_TIMESTAMP WHERE "slug" = 'boise-avimor-community-mahjong-club' AND "status" = 'NEEDS_REVIEW' AND ("website" IS NULL OR "website" = ''); -- Avimor Community Mahjong Club (Boise, ID)
