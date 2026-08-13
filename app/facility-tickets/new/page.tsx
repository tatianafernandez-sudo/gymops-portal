"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { supabase } from "@/lib/supabase/client";

export default function NewFacilityTicketPage() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const title = String(formData.get("title") || "");
    const location = String(formData.get("location") || "");
    const category = String(formData.get("category") || "");
    const priority = String(formData.get("priority") || "Medium");
    const assignedTo = String(
      formData.get("assignedTo") || "Unassigned"
    );
    const description = String(formData.get("description") || "");
    const dueDate = String(formData.get("dueDate") || "");
    const area = String(formData.get("area") || "");
    const safetyRisk = String(formData.get("safetyRisk") || "No");

    const newTicketNumber = `FT-${Date.now()}`;

    const { error } = await supabase
      .from("facility_tickets")
      .insert({
        id: newTicketNumber,
        title,
        location,
        category,
        priority,
        status: "Open",
        assigned_to: assignedTo,
        description,
        due_date: dueDate || null,
        area,
        safety_risk: safetyRisk,
      });

    if (error) {
      const fullMessage = [
        error.message,
        error.details,
        error.hint,
        error.code ? `Error code: ${error.code}` : "",
      ]
        .filter(Boolean)
        .join(" — ");

      setErrorMessage(
        fullMessage || "Supabase rejected the ticket submission."
      );
      setIsSubmitting(false);
      return;
    }

    setTicketNumber(newTicketNumber);
    setSubmitted(true);
    form.reset();
    setIsSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <div className="flex min-h-screen">
          <Sidebar />

          <main className="flex min-w-0 flex-1 items-center justify-center p-6">
            <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
                ✓
              </div>

              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-green-700">
                Ticket created successfully
              </p>

              <h1 className="mt-2 text-3xl font-bold">
                Facility ticket submitted
              </h1>

              <p className="mt-3 text-slate-500">
                Your new ticket has been saved and is ready for review.
              </p>

              <div className="mt-6 rounded-xl bg-slate-50 p-5">
                <p className="text-sm font-medium text-slate-500">
                  Ticket number
                </p>

                <p className="mt-1 text-2xl font-bold text-blue-600">
                  {ticketNumber}
                </p>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/facility-tickets"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  View Facility Tickets
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setTicketNumber("");
                    setSubmitted(false);
                    setErrorMessage("");
                  }}
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Create Another Ticket
                </button>
              </div>
            </section>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Maintenance Operations
                </p>

                <h1 className="mt-1 text-2xl font-bold lg:text-3xl">
                  Create Facility Ticket
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Report a building, equipment, maintenance, or safety issue.
                </p>
              </div>

              <Link
                href="/facility-tickets"
                className="w-fit rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                ← Back to Tickets
              </Link>
            </div>
          </header>

          <div className="p-6 lg:p-10">
            <form
              onSubmit={handleSubmit}
              className="mx-auto max-w-5xl space-y-6"
            >
              {errorMessage && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {errorMessage}
                </div>
              )}

              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
                <div>
                  <h2 className="text-xl font-bold">Ticket Details</h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Enter the basic information about the reported issue.
                  </p>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-semibold">
                      Gym Location <span className="text-red-600">*</span>
                    </span>

                    <select
                      name="location"
                      required
                      defaultValue=""
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="" disabled>
                        Select a location
                      </option>
                      <option value="Powerhouse Gym Miami">
                        Powerhouse Gym Miami
                      </option>
                      <option value="Powerhouse Gym Fort Lauderdale">
                        Powerhouse Gym Fort Lauderdale
                      </option>
                      <option value="Gold's Gym Daytona">
                        Gold&apos;s Gym Daytona
                      </option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-sm font-semibold">
                      Category <span className="text-red-600">*</span>
                    </span>

                    <select
                      name="category"
                      required
                      defaultValue=""
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      <option value="Building">Building</option>
                      <option value="Cleaning">Cleaning</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Fitness Equipment">
                        Fitness Equipment
                      </option>
                      <option value="HVAC">HVAC</option>
                      <option value="IT / Technology">IT / Technology</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Safety">Safety</option>
                      <option value="Security">Security</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-sm font-semibold">
                      Ticket Title <span className="text-red-600">*</span>
                    </span>

                    <input
                      type="text"
                      name="title"
                      required
                      placeholder="Example: Air conditioner not cooling group fitness room"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-sm font-semibold">
                      Description <span className="text-red-600">*</span>
                    </span>

                    <textarea
                      name="description"
                      required
                      rows={6}
                      placeholder="Describe the issue, when it started, and any troubleshooting already completed."
                      className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </label>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
                <div>
                  <h2 className="text-xl font-bold">
                    Assignment and Priority
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Route the ticket to the correct department and set its
                    urgency.
                  </p>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-semibold">
                      Priority <span className="text-red-600">*</span>
                    </span>

                    <select
                      name="priority"
                      required
                      defaultValue="Medium"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-sm font-semibold">Assign To</span>

                    <select
                      name="assignedTo"
                      defaultValue="Unassigned"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="Unassigned">Unassigned</option>
                      <option value="Operations">Operations</option>
                      <option value="General Manager">General Manager</option>
                      <option value="Assistant General Manager">
                        Assistant General Manager
                      </option>
                      <option value="Maintenance Team">
                        Maintenance Team
                      </option>
                      <option value="Housekeeping">Housekeeping</option>
                      <option value="Front Desk">Front Desk</option>
                      <option value="IT">IT</option>
                      <option value="Outside Vendor">Outside Vendor</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-sm font-semibold">Area of Club</span>

                    <input
                      type="text"
                      name="area"
                      placeholder="Example: Men's locker room"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-semibold">Target Due Date</span>

                    <input
                      type="date"
                      name="dueDate"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-sm font-semibold">
                      Is this a safety risk?
                    </span>

                    <select
                      name="safetyRisk"
                      defaultValue="No"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </label>
                </div>
              </section>

              <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <Link
                  href="/facility-tickets"
                  className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Submit Facility Ticket"}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}