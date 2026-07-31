export type Ticket = {
  id: string;
  title: string;
  location: string;
  category: string;
  priority: string;
  status: string;
  assignedTo: string;
  submitted: string;
  submittedAt?: string | null;
  description?: string;
  dueDate?: string;
  area?: string;
  safetyRisk?: string;
  lastUpdated?: string;
};

export type TicketActivity = {
  id: string;
  ticketId: string;
  activityType: string;
  message: string;
  previousValue?: string | null;
  newValue?: string | null;
  createdBy: string;
  createdAt: string;
};
export type TicketAttachment = {
  id: string;
  ticketId: string;
  fileName: string;
  filePath: string;
  fileUrl: string;
  fileType?: string | null;
  fileSize?: number | null;
  attachmentType: string;
  uploadedBy: string;
  createdAt: string;
};