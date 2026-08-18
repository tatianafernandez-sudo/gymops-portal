"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";

const procurementMetrics = [
  {
    label: "Pending Approval",
    value: "6",
    detail: "Requests awaiting review",
    icon: "⏳",
    style: "bg-amber-100 text-amber-700",
  },
  {
    label: "Approved / Ready",
    value: "4",
    detail: "Ready to place with vendor",
    icon: "✓",
    style: "bg-blue-100 text-blue-700",
  },
  {
    label: "Orders In Transit",
    value: "8",
    detail: "Orders not yet received",
    icon: "🚚",
    style: "bg-purple-100 text-purple-700",
  },
  {
    label: "Received This Month",
    value: "17",
    detail: "Completed purchase orders",
    icon: "📦",
    style: "bg-green-100 text-green-700",
  },
];

const recentRequests = [
  {
    id: "PR-1024",
    title: "C4 Energy Drink Restock",
    location: "Powerhouse Gym Fort Lauderdale",
    vendor: "Nutrabolt",
    amount: "$1,248.00",
    status: "Pending Approval",
    statusStyle: "bg-amber-100 text-amber-700",
  },
  {
    id: "PR-1023",
    title: "Cleaning Chemical Restock",
    location: "Powerhouse Gym Miami",
    vendor: "Facility Supply Co.",
    amount: "$486.25",
    status: "Approved",
    statusStyle: "bg-blue-100 text-blue-700",
  },
  {
    id: "PO-1019",
    title: "Replacement Treadmill Belt",
    location: "Gold's Gym Daytona",
    vendor: "Fitness Repair Vendor",
    amount: "$725.00",
    status: "Ordered",
    statusStyle: "bg-purple-100 text-purple-700",
  },
];

const policyChecks = [
  {
    name: "Approval Threshold",
    description: "Determine who must approve based on request value.",
    status: "Active",
  },
  {
    name: "Budget Check",
    description: "Verify the request against the club purchasing budget.",
    status: "Active",
  },
  {
    name: "Preferred Vendor",
    description: "Check whether an approved vendor should be used.",
    status: "Active",
  },
  {
    name: "Inventory Check",
    description: "Review quantity on hand for applicable purchases.",
    status: "Active",
  },
  {
    name: "Duplicate Order Check",
    description: "Look for similar open requests or purchase orders.",
    status: "Active",
  },
  {
    name: "Quote Requirement",
    description: "Determine whether supporting quotes are required.",
    status: "Active",
  },
];

const approvalQueue = [
  {
    title: "C4 Energy Drink Restock",
    location: "Fort Lauderdale",
    amount: "$1,248",
    recommendation: "Recommend Approval",
    recommendationStyle: "text-green-700 bg-green-100",
  },
  {
    title: "Locker Room Soap Dispensers",
    location: "Miami",
    amount: "$684",
    recommendation: "Review Required",
    recommendationStyle: "text-amber-700 bg-amber-100",
  },
  {
    title: "Replacement Cable Attachments",
    location: "Daytona",
    amount: "$935",
    recommendation: "Recommend Approval",
    recommendationStyle: "text-green-700 bg-green-100",
  },
];

export default function ProcurementPage() {
  const [requestText, setRequestText] = useState("");

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Purchasing & Vendor Management
                </p>

                <h1 className="mt-1 text-2xl font-bold lg:text-3xl">
                  Procurement
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Request, approve, order, receive, and manage purchasing across
                  all gym locations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  Purchase Requests
                </button>

                <button
                  type="button"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  Policies & Workflows
                </button>

                <button
                  type="button"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  Settings
                </button>
              </div>
            </div>
          </header>

          <div className="p-6 lg:p-10">
            {/* REQUEST ASSISTANT */}
            <section className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-lg">
              <div className="grid xl:grid-cols-[1.5fr_0.8fr]">
                <div className="p-7 lg:p-10">
                  <div className="max-w-3xl">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                      GymOps Request Assistant
                    </p>

                    <h2 className="mt-3 text-3xl font-bold">
                      What do you need to purchase?
                    </h2>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                      Describe what you need in your own words. GymOps will use
                      your purchasing policy, location, inventory information,
                      vendor data, and attachments to prepare the request.
                    </p>
                  </div>

                  <div className="mt-7 rounded-2xl border border-slate-700 bg-slate-900 p-4">
                    <textarea
                      value={requestText}
                      onChange={(event) => setRequestText(event.target.value)}
                      rows={5}
                      placeholder="Example: I need enough C4 for Fort Lauderdale to cover three weeks of stock. Cases are 12."
                      className="w-full resize-none bg-transparent p-2 text-base leading-7 text-white outline-none placeholder:text-slate-500"
                    />

                    <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-700 pt-4 sm:flex-row sm:items-center">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800"
                        >
                          📎 Attach Quote / Invoice
                        </button>

                        <button
                          type="button"
                          className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800"
                        >
                          📷 Add Photo
                        </button>
                      </div>

                      <button
                        type="button"
                        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                      >
                        Prepare Request →
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Try:
                    </span>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      Retail restock
                    </span>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      Equipment repair
                    </span>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      Cleaning supplies
                    </span>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      New equipment
                    </span>
                  </div>
                </div>

                <aside className="border-t border-slate-800 bg-slate-900 p-7 xl:border-l xl:border-t-0 lg:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                    GymOps will prepare
                  </p>

                  <div className="mt-5 space-y-4">
                    {[
                      "Requester & club location",
                      "Vendor & purchase category",
                      "Item and quantity",
                      "Estimated cost",
                      "Current inventory when available",
                      "Needed-by date",
                      "Required attachments",
                      "Approval route",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold">
                          ✓
                        </span>

                        <p className="text-sm text-slate-300">{item}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 rounded-xl border border-blue-900 bg-blue-950/40 p-4">
                    <p className="text-sm font-semibold text-blue-300">
                      Less form filling
                    </p>

                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      GymOps should only ask the requester questions when
                      required information cannot be determined automatically.
                    </p>
                  </div>
                </aside>
              </div>
            </section>

            {/* METRICS */}
            <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {procurementMetrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {metric.label}
                      </p>

                      <p className="mt-3 text-4xl font-bold">{metric.value}</p>
                    </div>

                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${metric.style}`}
                    >
                      {metric.icon}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    {metric.detail}
                  </p>
                </article>
              ))}
            </section>

            {/* APPROVAL QUEUE + POLICY */}
            <section className="mt-8 grid gap-6 xl:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                    Approver Workspace
                  </p>

                  <h2 className="mt-2 text-xl font-bold">
                    Requests Needing Review
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Requests are pre-checked before reaching the human
                    approver.
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  {approvalQueue.map((request) => (
                    <div key={request.title} className="p-6">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <p className="font-bold">{request.title}</p>

                          <p className="mt-1 text-sm text-slate-500">
                            {request.location}
                          </p>
                        </div>

                        <p className="text-lg font-bold">{request.amount}</p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${request.recommendationStyle}`}
                        >
                          {request.recommendation}
                        </span>

                        <button
                          type="button"
                          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
                        >
                          Review Request
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                        Policy Pre-Check
                      </p>

                      <h2 className="mt-2 text-xl font-bold">
                        Automated Procurement Review
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        GymOps evaluates each request before approval routing.
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      Active
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 p-6 sm:grid-cols-2">
                  {policyChecks.map((check) => (
                    <article
                      key={check.name}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold">{check.name}</p>

                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                      </div>

                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        {check.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* POLICY / WORKFLOW */}
            <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                      Procurement Administration
                    </p>

                    <h2 className="mt-2 text-xl font-bold">
                      Purchase Request Policy & Workflow
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Purchasing rules control what GymOps asks, checks, and
                      routes for approval.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                      Active Policy
                    </span>

                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                      Version 1
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="border-b border-slate-200 p-6 lg:border-b-0 lg:border-r">
                  <p className="text-sm font-bold">Policy View</p>

                  <div className="mt-4 rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                    <p>
                      Purchase requests may be submitted by authorized club
                      managers and operations staff for approved business
                      expenses.
                    </p>

                    <p className="mt-3">
                      Requests will be reviewed according to purchase amount,
                      category, club location, budget availability, preferred
                      vendor requirements, inventory needs, and supporting
                      documentation.
                    </p>

                    <p className="mt-3">
                      Requests requiring additional approval will automatically
                      route to the appropriate approver before an order or
                      purchase order can be issued.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="mt-4 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
                  >
                    Edit Purchase Request Policy
                  </button>
                </div>

                <div className="p-6">
                  <p className="text-sm font-bold">Workflow View</p>

                  <div className="mt-5 space-y-2">
                    {[
                      "Purchase Request",
                      "Policy & Budget Check",
                      "Approval Routing",
                      "Approved",
                      "Order / Purchase Order",
                      "In Transit",
                      "Receiving",
                      "Closed",
                    ].map((step, index) => (
                      <div key={step}>
                        <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                            {index + 1}
                          </span>

                          <p className="text-sm font-semibold">{step}</p>
                        </div>

                        {index < 7 && (
                          <div className="ml-7 h-3 border-l-2 border-slate-200" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  Policy changes should be saved as a draft, reviewed, and
                  published before becoming active.
                </p>

                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-slate-200 px-3 py-1.5 text-slate-600">
                    Draft
                  </span>

                  <span>→</span>

                  <span className="rounded-full bg-amber-100 px-3 py-1.5 text-amber-700">
                    Review
                  </span>

                  <span>→</span>

                  <span className="rounded-full bg-green-100 px-3 py-1.5 text-green-700">
                    Published / Active
                  </span>
                </div>
              </div>
            </section>

            {/* RECENT REQUESTS */}
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold">
                    Recent Purchase Requests
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Latest purchasing activity across all locations.
                  </p>
                </div>

                <button
                  type="button"
                  className="text-sm font-bold text-blue-600"
                >
                  View All Requests
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Request</th>
                      <th className="px-6 py-4 font-semibold">Location</th>
                      <th className="px-6 py-4 font-semibold">Vendor</th>
                      <th className="px-6 py-4 font-semibold">Amount</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {recentRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-slate-50">
                        <td className="px-6 py-5">
                          <p className="text-xs font-bold text-blue-600">
                            {request.id}
                          </p>

                          <p className="mt-1 font-semibold">{request.title}</p>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {request.location}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {request.vendor}
                        </td>

                        <td className="px-6 py-5 text-sm font-bold">
                          {request.amount}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${request.statusStyle}`}
                          >
                            {request.status}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <button
                            type="button"
                            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                          >
                            Open
                          </button>
                        </td>
                      </tr>
                    ))}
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