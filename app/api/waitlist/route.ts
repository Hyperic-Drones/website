import { type NewWaitlistSubmission, waitlistSubmissions } from "@/db/schema";
import { db } from "@/lib/db";

type WaitlistPayload = {
  name: string;
  email: string;
  simulation?: string;
  userId?: string;
  numberOfHoursPlayed?: number;
  dataTypes?: string;
  notes?: string;
  consent: boolean;
};

export async function POST(request: Request) {
  let body: WaitlistPayload;

  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body?.name || !body?.email) {
    return Response.json(
      { ok: false, error: "Name and email are required." },
      { status: 400 }
    );
  }

  const emailNormalized = body.email.trim().toLowerCase();

  const submission: NewWaitlistSubmission = {
    fullName: body.name.trim(),
    email: emailNormalized,
    simulationType: body.simulation?.trim() || null,
    userId: body.userId?.trim() || null,
    numberOfHoursPlayed: body.numberOfHoursPlayed || null,
    dataTypes: body.dataTypes?.trim() || null,
    notes: body.notes?.trim() || null,
    consent: Boolean(body.consent),
  };

  try {
    const inserted = await db
      .insert(waitlistSubmissions)
      .values(submission)
      .onConflictDoNothing()
      .returning({ id: waitlistSubmissions.id });

    if (inserted.length === 0) {
      return Response.json(
        { ok: false, error: "We already have your information, thank you!" },
        { status: 409 }
      );
    }
  } catch (err) {
    const maybeError = err as { code?: string; message?: string } | null;

    console.error("Waitlist submission failed", err);

    const message =
      process.env.NODE_ENV === "development"
        ? maybeError?.message || "Unable to save your submission."
        : "Unable to save your submission.";

    return Response.json({ ok: false, error: message }, { status: 500 });
  }

  return Response.json({ ok: true });
}

