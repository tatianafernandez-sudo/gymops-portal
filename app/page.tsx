import Sidebar from "./components/Sidebar";
import SignOutButton from "./components/SignOutButton";

const executiveMetrics = [
  {
    label: "Facility Tickets",
    value: "14",
    detail: "3 critical · 4 overdue",
    icon: "🔧",
    status: "Needs attention",
    statusStyle: "bg-red-100 text-red-700",
  },
  {
    label: "Club Cleanliness",
    value: "97%",
    detail: "Average across all clubs",
    icon: "🧹",
    status: "On target",
    statusStyle: "bg-green-100 text-green-700",
  },
  {
    label: "Staffing",
    value: "2",
    detail: "Open shifts today",
    icon: "👥",
    status: "Review coverage",
    statusStyle: "bg-amber-100 text-amber-700",
  },
  {
    label: "Revenue",
    value: "103%",
    detail: "Of daily goal",
    icon: "$",
    status: "Above goal",
    statusStyle: "bg-green-100 text-green-700",
  },
  {
    label: "Member Complaints",
    value: "4",
    detail: "2 awaiting response",
    icon: "💬",
    status: "Action required",
    statusStyle: "bg-amber-100 text-amber-700",
  },
  {
    label: "Inventory Variances",
    value: "2",
    detail: "Both in Fort Lauderdale",
    icon: "📦",
    status: "Investigate",
    statusStyle: "bg-amber-100 text-amber-700",
  },
];

const executiveBrief = [
  {
    level: "Critical",
    message:
      "Powerhouse Gym Fort Lauderdale has two critical facility tickets.",
    badgeStyle: "bg-red-100 text-red-700",
    dotStyle: "bg-red-500",
  },
  {
    level: "Review",
    message:
      "Two inventory variances were reported in Fort Lauderdale retail stock.",
    badgeStyle: "bg-amber-100 text-amber-700",
    dotStyle: "bg-amber-500",
  },
  {
    level: "Positive",
    message:
      "Gold’s Gym Daytona is operating with no critical issues today.",
    badgeStyle: "bg-green-100 text-green-700",
    dotStyle: "bg-green-500",
  },
  {
    level: "Positive",
    message:
      "Powerhouse Gym Miami achieved a 98% club cleanliness score.",
    badgeStyle: "bg-green-100 text-green-700",
    dotStyle: "bg-green-500",
  },
];

const locations = [
  {
    name: "Powerhouse Gym Miami",
    shortName: "Miami",
    healthScore: 96,
    healthStyle: "bg-green-100 text-green-700",
    tickets: 4,
    cleanliness: "98%",
    staffing: "Fully staffed",
    revenue: "103%",
    complaints: 1,
    inventory: 0,
  },
  {
    name: "Powerhouse Gym Fort Lauderdale",
    shortName: "Fort Lauderdale",
    healthScore: 91,
    healthStyle: "bg-amber-100 text-amber-700",
    tickets: 8,
    cleanliness: "94%",
    staffing: "1 call-out",
    revenue: "97%",
    complaints: 3,
    inventory: 2,
  },
  {
    name: "Gold’s Gym Daytona",
    shortName: "Daytona",
    healthScore: 98,
    healthStyle: "bg-green-100 text-green-700",
    tickets: 2,
    cleanliness: "99%",
    staffing: "Fully staffed",
    revenue: "109%",
    complaints: 0,
    inventory: 0,
  },
];

const actionItems = [
  {
    title: "HVAC system not cooling group fitness room",
    location: "Powerhouse Gym Fort Lauderdale",
    category: "Facility Ticket",
    priority: "Critical",
    time: "12 minutes ago",
    priorityStyle: "bg-red-100 text-red-700",
  },
  {
    title: "Supplement inventory count does not match system total",
    location: "Powerhouse Gym Fort Lauderdale",
    category: "Inventory Variance",
    priority: "Review",
    time: "42 minutes ago",
    priorityStyle: "bg-amber-100 text-amber-700",
  },
  {
    title: "Member complaint awaiting manager response",
    location: "Powerhouse Gym Miami",
    category: "Member Complaint",
    priority: "Open",
    time: "1 hour ago",
    priorityStyle: "bg-blue-100 text-blue-700",
  },
  {
    title: "Closing cleanliness inspection completed",
    location: "Gold’s Gym Daytona",
    category: "Club Cleanliness",
    priority: "Completed",
    time: "2 hours ago",
    priorityStyle: "bg-green-100 text-green-700",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Multi-Club Operations Center
                </p>

                <h2 className="mt-1 text-2xl font-bold lg:text-3xl">
                  Executive Dashboard
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Daily operating overview for all three gym locations
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm">
                  <option>All Locations</option>
                  <option>Powerhouse Gym Miami</option>
                  <option>Powerhouse Gym Fort Lauderdale</option>
                  <option>Gold’s Gym Daytona</option>
                </select>

                <button
                  type="button"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  View Reports
                </button>

                <button
                  type="button"
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  New Facility Ticket
                </button>

                <SignOutButton />
              </div>
            </div>
          </header>

          <div className="p-6 lg:p-10">
            <section className="rounded-2xl bg-slate-950 p-6 text-white shadow-sm lg:p-8">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                    Morning Executive Brief
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Three items need your attention
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Current operating summary across Miami, Fort Lauderdale,
                    and Daytona
                  </p>
                </div>

                <button
                  type="button"
                  className="w-fit rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Review All Alerts
                </button>
              </div>

              <div className="mt-7 grid gap-4 xl:grid-cols-2">
                {executiveBrief.map((item) => (
                  <article
                    key={item.message}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.dotStyle}`}
                      />

                      <div>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${item.badgeStyle}`}
                        >
                          {item.level}
                        </span>

                        <p className="mt-3 text-sm leading-6 text-slate-200">
                          {item.message}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <div className="mb-5">
                <h3 className="text-xl font-bold">Daily Operating Metrics</h3>

                <p className="mt-1 text-sm text-slate-500">
                  Your six primary areas of operational oversight
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {executiveMetrics.map((metric) => (
                  <article
                    key={metric.label}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          {metric.label}
                        </p>

                        <p className="mt-3 text-4xl font-bold">
                          {metric.value}
                        </p>
                      </div>

                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl">
                        {metric.icon}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-500">
                      {metric.detail}
                    </p>

                    <span
                      className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${metric.statusStyle}`}
                    >
                      {metric.status}
                    </span>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-xl font-bold">Club Performance</h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Operating health for all three locations
                  </p>
                </div>

                <button
                  type="button"
                  className="w-fit text-sm font-semibold text-blue-600"
                >
                  View location details
                </button>
              </div>

              <div className="grid gap-5 xl:grid-cols-3">
                {locations.map((location) => (
                  <article
                    key={location.name}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                          {location.shortName}
                        </p>

                        <h4 className="mt-2 text-lg font-bold">
                          {location.name}
                        </h4>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-sm font-bold ${location.healthStyle}`}
                      >
                        {location.healthScore}%
                      </span>
                    </div>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-blue-600"
                        style={{ width: `${location.healthScore}%` }}
                      />
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Facility tickets</p>
                        <p className="mt-1 font-bold">{location.tickets}</p>
                      </div>

                      <div>
                        <p className="text-slate-500">Cleanliness</p>
                        <p className="mt-1 font-bold">
                          {location.cleanliness}
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-500">Staffing</p>
                        <p className="mt-1 font-bold">{location.staffing}</p>
                      </div>

                      <div>
                        <p className="text-slate-500">Revenue goal</p>
                        <p className="mt-1 font-bold">{location.revenue}</p>
                      </div>

                      <div>
                        <p className="text-slate-500">Complaints</p>
                        <p className="mt-1 font-bold">
                          {location.complaints}
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-500">
                          Inventory variances
                        </p>

                        <p className="mt-1 font-bold">
                          {location.inventory}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="mt-6 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
                    >
                      Open Club Dashboard
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold">
                    Priority Action Items
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Issues requiring manager or executive follow-up
                  </p>
                </div>

                <button
                  type="button"
                  className="w-fit text-sm font-semibold text-blue-600"
                >
                  View all action items
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {actionItems.map((item) => (
                  <article
                    key={item.title}
                    className="flex flex-col justify-between gap-4 p-6 lg:flex-row lg:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{item.title}</p>

                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {item.category}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-500">
                        {item.location} · {item.time}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${item.priorityStyle}`}
                      >
                        {item.priority}
                      </span>

                      <button
                        type="button"
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                      >
                        Review
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}