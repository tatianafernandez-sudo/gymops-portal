import { Ticket, TicketActivity } from "./types";
import { formatDateTime } from "./utils";

type Props = {
  ticket: Ticket;
  activities: TicketActivity[];
  loadingActivities: boolean;
};

function getActivityLabel(activityType: string) {
  if (activityType === "status") return "Status Changed";
  if (activityType === "assignment") return "Assignment Changed";
  if (activityType === "priority") return "Priority Changed";
  if (activityType === "note") return "Internal Note";

  return "Ticket Activity";
}

function getActivityDotStyle(activityType: string) {
  if (activityType === "status") return "bg-blue-600";
  if (activityType === "assignment") return "bg-purple-600";
  if (activityType === "priority") return "bg-orange-600";
  if (activityType === "note") return "bg-slate-700";

  return "bg-slate-500";
}

export default function TicketTimeline({
  ticket,
  activities,
  loadingActivities,
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
      <div>
        <h2 className="text-xl font-bold">Activity History</h2>

        <p className="mt-1 text-sm text-slate-500">
          Review notes and changes made to this ticket.
        </p>
      </div>

      {loadingActivities ? (
        <p className="mt-6 text-sm text-slate-500">
          Loading activity...
        </p>
      ) : (
        <div className="mt-6 space-y-7 border-l-2 border-slate-200 pl-6">
          {activities.map((activity) => (
            <div key={activity.id} className="relative">
              <div
                className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full ${getActivityDotStyle(
                  activity.activityType,
                )}`}
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <p className="font-semibold">
                    {getActivityLabel(activity.activityType)}
                  </p>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {activity.message}
                  </p>

                  {(activity.previousValue ||
                    activity.newValue) && (
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {activity.previousValue || "Not set"} →{" "}
                      {activity.newValue || "Not set"}
                    </p>
                  )}
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <p className="text-xs font-semibold text-slate-600">
                    {activity.createdBy}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {formatDateTime(activity.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="relative">
            <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-green-600" />

            <p className="font-semibold">Ticket Created</p>

            <p className="mt-1 text-sm text-slate-500">
              Ticket was submitted on{" "}
              {ticket.submitted || "an unavailable date"}.
            </p>
          </div>
        </div>
      )}

      {!loadingActivities && activities.length === 0 && (
        <p className="mt-6 text-sm text-slate-500">
          No additional activity has been recorded yet.
        </p>
      )}
    </article>
  );
}