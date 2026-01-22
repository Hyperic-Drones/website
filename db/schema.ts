import { sql } from "drizzle-orm";
import {
  bigserial,
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const waitlistSubmissions = pgTable(
  "waitlist_submissions",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    fullName: text("full_name").notNull(),
    email: text("email").notNull(),
    simulationType: text("simulation_type"),
    userId: text("simulation_user_id"),
    numberOfHoursPlayed: integer("number_of_hours_played"),
    dataTypes: text("data_types"),
    notes: text("notes"),
    consent: boolean("consent").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    emailLowerIdx: uniqueIndex("waitlist_submissions_email_lower_idx").on(
      sql`lower(${table.email})`
    ),
    createdAtIdx: index("waitlist_submissions_created_at_idx").on(
      table.createdAt
    ),
  })
);

export type NewWaitlistSubmission = typeof waitlistSubmissions.$inferInsert;

