"use client";

import { useState } from "react";

export default function WaitlistPage() {
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("saving");
    setError(null);

    const formData = new FormData(form);
    try {
      const payload = {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        simulationType: String(formData.get("simulationType") ?? "").trim(),
        userId: String(formData.get("userId") ?? "").trim(),
        dataTypes: String(formData.get("dataTypes") ?? "").trim(),
        notes: String(formData.get("notes") ?? "").trim(),
        consent: formData.get("consent") === "on",
      };

      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let message = "Unable to join waitlist.";

        try {
          const payload = (await response.json()) as { error?: string };
          message = payload.error || message;
        } catch {
          // Ignore JSON parse errors and fall back to default message.
        }

        throw new Error(message);
      }

      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
        <div className="absolute inset-0 bg-linear-to-b from-white via-sky-50 to-white" />
        <div className="relative z-10 w-full max-w-5xl px-4 md:px-8">
          <div className="text-center space-y-5 mb-12">
            <p className="text-sm font-medium text-sky-600 uppercase tracking-[0.2em]">
              Waitlist
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight">
                Turn FPV flight logs into safer autonomy
            </h1>
            <p className="text-base md:text-lg text-neutral-600 max-w-3xl mx-auto">
              We are collecting real-world and simulation flight data to accelerate development of safe and reliable autonomy.
              If you operate 5 - 10 inch FPV drones and can contribute telemetry, video, or mission logs, we would love to talk more.
            </p>
          </div>

          <div className="bg-white/80 border border-neutral-200 rounded-2xl p-6 md:p-10 shadow-sm backdrop-blur">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-neutral-700" htmlFor="name">
                    Full name*
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    required
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-neutral-700" htmlFor="email">
                    Email*
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@domain.com"
                    required
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-neutral-700" htmlFor="simulation">
                    Simulation you play on
                  </label>
                  <input
                    id="simulation"
                    name="simulation"
                    type="text"
                    placeholder="Liftoff, Velocidrone, DRL"
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-neutral-700" htmlFor="numberOfHoursPlayed">
                    Number of total hours played
                  </label>
                  <input
                    id="numberOfHoursPlayed"
                    name="numberOfHoursPlayed"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    step="1"
                    min="0"
                    placeholder="50"
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>

              <div className="grid gap-6">
              <div className="space-y-2">
                  <label className="text-sm text-neutral-700" htmlFor="userId">
                    Simulation User ID
                  </label>
                  <input
                    id="userId"
                    name="userId"
                    type="text"
                    placeholder="JohnTrixLover"
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>

              {/* <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-sm text-neutral-700" htmlFor="fleet">
                    Fleet size
                  </label>
                  <select
                    id="fleet"
                    name="fleetSize"
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  >
                    <option value="">Select range</option>
                    <option value="1-5">1-5</option>
                    <option value="6-20">6-20</option>
                    <option value="21-100">21-100</option>
                    <option value="100+">100+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-neutral-700" htmlFor="region">
                    Primary region
                  </label>
                  <input
                    id="region"
                    name="region"
                    type="text"
                    placeholder="North America, EU, APAC"
                    className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div> */}

              <div className="space-y-2">
                <label className="text-sm text-neutral-700" htmlFor="dataTypes">
                  Data you can share
                </label>
                <textarea
                  id="dataTypes"
                  name="dataTypes"
                  rows={4}
                  placeholder="Telemetry, video, sensor logs, mission plans, environment data..."
                  className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-neutral-700" htmlFor="notes">
                  Notes or constraints
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  placeholder="Data formats, anonymization needs, preferred contact method..."
                  className="w-full rounded-lg bg-white border border-neutral-200 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-neutral-600">
                <input
                  type="checkbox"
                  name="consent"
                  className="mt-1 h-4 w-4 rounded border-neutral-300 bg-white text-sky-600 focus:ring-2 focus:ring-sky-200"
                />
                I am open to discussing a data partnership for training fully
                autonomous drones.
              </label>

              <button
                type="submit"
                disabled={status === "saving"}
                className="w-full md:w-auto px-6 py-3 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-500 transition-colors"
              >
                {status === "saving" ? "Joining..." : "Join the waitlist"}
              </button>
              {status === "success" && (
                <p className="text-sm text-emerald-600">
                  Thanks! We will be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-rose-600">{error}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}