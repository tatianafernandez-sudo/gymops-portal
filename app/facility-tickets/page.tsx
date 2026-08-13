"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "@/lib/supabase/client";

type Ticket = {
  id: string;
  title: string;
  location: string;
  category: string;
  priority: string;
  status: string;
  assignedTo: string;
  submitted: string;
};

const demoTickets: Ticket[] = [
  {
    id: "FT-1048",
    title: "HVAC not cooling group fitness room",
    location: "Powerhouse Gym Fort Lauderdale",
    category: "HVAC",
    priority: "Critical",
    status: "Open",
    assignedTo: "Unassigned",
    submitted: "Today, 8:42 AM",
  },
  {
    id: "FT-1047",
    title: "Men’s locker room shower leaking",
    location: "Powerhouse Gym Miami",
    category: "Plumbing",
    priority: "High",
    status: "In Progress",
    assignedTo: "Maintenance Team",
    submitted: "Today, 7:15 AM",
  },
  {
    id: "FT-1046",
    title: "Treadmill belt slipping during use",
    location: "Gold’s Gym Daytona",
    category: "Fitness Equipment",
    priority: "Medium",
    status: "Vendor Scheduled",
    assignedTo: "Fitness Repair Vendor",
    submitted: "Yesterday, 4:35 PM",
  },
  {
    id: "FT-1045",
    title: "Parking lot light is not working",
    location: "Powerhouse Gym Fort Lauderdale",
    category: "Electrical",
    priority: "Medium",
    status: "Open",
    assignedTo: "Unassigned",
    submitted: "Yesterday, 2:10 PM",
  },
  {
    id: "FT-1044",
    title: "Front entrance door closing too quickly",
    location: "Powerhouse Gym Miami",
    category: "Building",
    priority: "Low",
    status: "Completed",
    assignedTo: "Maintenance Team",
    submitted: "July 26, 2026",
  },
];

function getPriorityStyle(priority: string) {
  if (priority === "Critical") return "bg-red-100 text-red-700";
  if (priority === "High") return "bg-orange-100 text-orange-700";
  if (priority === "Medium") return "bg-amber-100 text-amber-700";
  return "bg-slate-100 text-slate-700";
}

function getStatusStyle(status: string) {
  if (status === "Completed") return "bg-green-100 text-green-700";
  if (status === "In Progress") return "bg-blue-100 text-blue-700";
  if (status === "Vendor Scheduled") return "bg-purple-100 text-purple-700";
  return "bg-slate-100 text-slate-700";
}

export default function FacilityTicketsPage() {
  const [savedTickets, setSavedTickets] = useState<Ticket[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

useEffect(() => {
  async function loadTickets() {
  const { data, error } = await supabase
  .from("facility_tickets")
  .select("*")
  .order("submitted_at", { ascending: false });

if (error) {
  alert(
    `Supabase error:\n${error.message}\n\nCode: ${error.code}\nDetails: ${
      error.details || "None"
    }`
  );

  setSavedTickets([]);
  return;
}

    const formattedTickets: Ticket[] = (data || []).map((ticket) => ({
      id: ticket.id,
      title: ticket.title,
      location: ticket.location,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status,
      assignedTo: ticket.assigned_to || "Unassigned",
 submitted: ticket.submitted_at
  ? new Date(ticket.submitted_at).toLocaleString()
  : "",
    }));

    setSavedTickets(formattedTickets);
  }

  loadTickets();
}, []);

  const allTickets = useMemo(() => savedTickets, [savedTickets]);

  const filteredTickets = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return allTickets.filter((ticket) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        ticket.id.toLowerCase().includes(normalizedSearch) ||
        ticket.title.toLowerCase().includes(normalizedSearch) ||
        ticket.category.toLowerCase().includes(normalizedSearch) ||
        ticket.assignedTo.toLowerCase().includes(normalizedSearch);

      const matchesLocation =
        locationFilter === "All Locations" || ticket.location === locationFilter;

      const matchesStatus =
        statusFilter === "All Statuses" || ticket.status === statusFilter;

      return matchesSearch && matchesLocation && matchesStatus;
    });
  }, [allTickets, locationFilter, searchTerm, statusFilter]);

  const openCount = allTickets.filter(
    (ticket) => ticket.status !== "Completed"
  ).length;

  const criticalCount = allTickets.filter(
    (ticket) => ticket.priority === "Critical"
  ).length;

  const completedCount = allTickets.filter(
    (ticket) => ticket.status === "Completed"
  ).length;

  const ticketMetrics = [
    {
      label: "Open Tickets",
      value: String(openCount),
      detail: "Across all three clubs",
    },
    {
      label: "Critical",
      value: String(criticalCount),
      detail: "Immediate attention",
    },
    {
      label: "Total Tickets",
      value: String(allTickets.length),
      detail: "Saved and sample tickets",
    },
    {
      label: "Completed",
      value: String(completedCount),
      detail: "Tickets marked complete",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Maintenance Operations
                </p>

                <h1 className="mt-1 text-2xl font-bold lg:text-3xl">
                  Facility Tickets
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Track facility, building, and equipment issues across all
                  three clubs.
                </p>
              </div>

              <Link
                href="/facility-tickets/new"
                className="w-fit rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                + Create Facility Ticket
              </Link>
            </div>
          </header>

          <div className="p-6 lg:p-10">
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {ticketMetrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <p className="text-sm font-medium text-slate-500">
                    {metric.label}
                  </p>

                  <p className="mt-3 text-4xl font-bold">{metric.value}</p>

                  <p className="mt-2 text-sm text-slate-500">
                    {metric.detail}
                  </p>
                </article>
              ))}
            </section>

            <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
                  <div>
                    <h2 className="text-xl font-bold">All Facility Tickets</h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Review, assign, and monitor reported issues.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Search tickets..."
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                    />

                    <select
                      value={locationFilter}
                      onChange={(event) => setLocationFilter(event.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    >
                      <option>All Locations</option>
                      <option>Powerhouse Gym Miami</option>
                      <option>Powerhouse Gym Fort Lauderdale</option>
                      <option>Gold’s Gym Daytona</option>
                    </select>

                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    >
                      <option>All Statuses</option>
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Vendor Scheduled</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[1100px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Ticket</th>
                      <th className="px-6 py-4 font-semibold">Location</th>
                      <th className="px-6 py-4 font-semibold">Category</th>
                      <th className="px-6 py-4 font-semibold">Priority</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Assigned To</th>
                      <th className="px-6 py-4 font-semibold">Submitted</th>
                      <th className="px-6 py-4 font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredTickets.map((ticket, index) => (
                      <tr
                        key={`${ticket.id}-${ticket.submitted}-${ticket.title}-${index}`}
                        className="hover:bg-slate-50"
                      >
                        <td className="px-6 py-5">
                          <p className="text-xs font-bold text-blue-600">
                            {ticket.id}
                          </p>

                          <p className="mt-1 max-w-xs font-semibold">
                            {ticket.title}
                          </p>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {ticket.location}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {ticket.category}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                              ticket.priority
                            )}`}
                          >
                            {ticket.priority}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                              ticket.status
                            )}`}
                          >
                            {ticket.status}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {ticket.assignedTo}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {ticket.submitted}
                        </td>

                        <td className="px-6 py-5">
                          <Link
                            href={`/facility-tickets/${ticket.id}`}
                            className="inline-block rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}

                    {filteredTickets.length === 0 && (
                      <tr>
                        <td
                          colSpan={8}
                          className="px-6 py-12 text-center text-sm text-slate-500"
                        >
                          No facility tickets match your search or filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}