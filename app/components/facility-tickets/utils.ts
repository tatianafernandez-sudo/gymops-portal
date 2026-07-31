export function getPriorityStyle(priority: string) {
  if (priority === "Critical") {
    return "bg-red-100 text-red-700";
  }

  if (priority === "High") {
    return "bg-orange-100 text-orange-700";
  }

  if (priority === "Medium") {
    return "bg-amber-100 text-amber-700";
  }

  return "bg-slate-100 text-slate-700";
}

export function getStatusStyle(status: string) {
  if (status === "Completed" || status === "Closed") {
    return "bg-green-100 text-green-700";
  }

  if (status === "In Progress" || status === "Assigned") {
    return "bg-blue-100 text-blue-700";
  }

  if (
    status === "Vendor Scheduled" ||
    status === "Waiting on Vendor"
  ) {
    return "bg-purple-100 text-purple-700";
  }

  return "bg-slate-100 text-slate-700";
}

export function formatDueDate(dueDate?: string) {
  if (!dueDate) {
    return "No due date assigned";
  }

  const date = new Date(`${dueDate}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return dueDate;
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(value?: string | null) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function getNextStatus(currentStatus: string) {
  if (currentStatus === "Open") {
    return "Assigned";
  }

  if (currentStatus === "Assigned") {
    return "In Progress";
  }

  if (currentStatus === "In Progress") {
    return "Completed";
  }

  if (currentStatus === "Completed") {
    return "Closed";
  }

  return "Open";
}