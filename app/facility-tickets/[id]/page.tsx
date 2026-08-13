"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import Sidebar from "../../components/Sidebar";
import TicketAttachments from "../../components/facility-tickets/TicketAttachments";
import TicketEditForm from "../../components/facility-tickets/TicketEditForm";
import TicketHeader from "../../components/facility-tickets/TicketHeader";
import TicketInformation from "../../components/facility-tickets/TicketInformation";
import TicketNotes from "../../components/facility-tickets/TicketNotes";
import TicketQuickActions from "../../components/facility-tickets/TicketQuickActions";
import TicketTimeline from "../../components/facility-tickets/TicketTimeline";

import type {
  Ticket,
  TicketActivity,
  TicketAttachment,
} from "../../components/facility-tickets/types";

import {
  formatDateTime,
  getNextStatus,
} from "../../components/facility-tickets/utils";

import { supabase } from "@/lib/supabase/client";

type MessageType = "success" | "error";

type ActivityInsert = {
  ticket_id: string;
  activity_type: string;
  message: string;
  previous_value?: string | null;
  new_value?: string | null;
  created_by: string;
};

function mapTicket(data: Record<string, any>): Ticket {
  return {
    id: data.id,
    title: data.title || "",
    location: data.location || "",
    category: data.category || "Other",
    priority: data.priority || "Medium",
    status: data.status || "Open",
    assignedTo: data.assigned_to || "Unassigned",
    submitted: formatDateTime(data.submitted_at),
    submittedAt: data.submitted_at,
    description: data.description || "",
    dueDate: data.due_date || "",
    area: data.area || "",
    safetyRisk: data.safety_risk || "No",
    lastUpdated: formatDateTime(data.last_updated),
  };
}

function mapActivity(
  data: Record<string, any>,
): TicketActivity {
  return {
    id: data.id,
    ticketId: data.ticket_id,
    activityType: data.activity_type,
    message: data.message,
    previousValue: data.previous_value,
    newValue: data.new_value,
    createdBy: data.created_by || "Operations",
    createdAt: data.created_at,
  };
}

function mapAttachment(
  data: Record<string, any>,
): TicketAttachment {
  return {
    id: data.id,
    ticketId: data.ticket_id,
    fileName: data.file_name,
    filePath: data.file_path,
    fileUrl: data.file_url,
    fileType: data.file_type,
    fileSize: data.file_size,
    attachmentType: data.attachment_type || "general",
    uploadedBy: data.uploaded_by || "Operations",
    createdAt: data.created_at,
  };
}

export default function FacilityTicketDetailsPage() {
  const params = useParams<{ id: string }>();
  const ticketId = decodeURIComponent(params.id);

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [editingTicket, setEditingTicket] =
    useState<Ticket | null>(null);

  const [activities, setActivities] = useState<
    TicketActivity[]
  >([]);

  const [attachments, setAttachments] = useState<
    TicketAttachment[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [loadingActivities, setLoadingActivities] =
    useState(true);
  const [loadingAttachments, setLoadingAttachments] =
    useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [deletingAttachmentId, setDeletingAttachmentId] =
    useState<string | null>(null);

  const [note, setNote] = useState("");
  const [noteCreatedBy, setNoteCreatedBy] =
    useState("Operations");

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [attachmentType, setAttachmentType] =
    useState("general");

  const [uploadedBy, setUploadedBy] =
    useState("Operations");

  const [saveMessage, setSaveMessage] = useState("");
  const [messageType, setMessageType] =
    useState<MessageType>("success");

  const showMessage = useCallback(
    (message: string, type: MessageType) => {
      setSaveMessage(message);
      setMessageType(type);

      window.setTimeout(() => {
        setSaveMessage("");
      }, 4000);
    },
    [],
  );

  const loadTicket = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("facility_tickets")
      .select("*")
      .eq("id", ticketId)
      .single();

    if (error) {
      console.error(
        "Unable to load facility ticket:",
        error,
      );

      setTicket(null);
      setEditingTicket(null);
      setLoading(false);
      return;
    }

    const formattedTicket = mapTicket(data);

    setTicket(formattedTicket);
    setEditingTicket(formattedTicket);
    setLoading(false);
  }, [ticketId]);

  const loadActivities = useCallback(async () => {
    setLoadingActivities(true);

    const { data, error } = await supabase
      .from("facility_ticket_activity")
      .select("*")
      .eq("ticket_id", ticketId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(
        "Unable to load ticket activity:",
        error,
      );

      setActivities([]);
      setLoadingActivities(false);
      return;
    }

    setActivities((data || []).map(mapActivity));
    setLoadingActivities(false);
  }, [ticketId]);

  const loadAttachments = useCallback(async () => {
    setLoadingAttachments(true);

    const { data, error } = await supabase
      .from("facility_ticket_attachments")
      .select("*")
      .eq("ticket_id", ticketId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(
        "Unable to load attachments:",
        error,
      );

      setAttachments([]);
      setLoadingAttachments(false);
      return;
    }

    setAttachments((data || []).map(mapAttachment));
    setLoadingAttachments(false);
  }, [ticketId]);

  useEffect(() => {
    loadTicket();
    loadActivities();
    loadAttachments();
  }, [
    loadTicket,
    loadActivities,
    loadAttachments,
  ]);

  async function recordActivities(
    activityEntries: ActivityInsert[],
  ) {
    if (activityEntries.length === 0) {
      return true;
    }

    const { error } = await supabase
      .from("facility_ticket_activity")
      .insert(activityEntries);

    if (error) {
      console.error(
        "Unable to record ticket activity:",
        error,
      );

      return false;
    }

    return true;
  }

  function openEditForm() {
    if (!ticket) {
      return;
    }

    setEditingTicket({ ...ticket });
    setIsEditing(true);
    setSaveMessage("");
  }

  function cancelEditing() {
    if (ticket) {
      setEditingTicket({ ...ticket });
    }

    setIsEditing(false);
  }

  async function handleSaveTicket() {
    if (!ticket || !editingTicket) {
      return;
    }

    if (!editingTicket.title.trim()) {
      showMessage(
        "Ticket title is required.",
        "error",
      );
      return;
    }

    setIsSaving(true);

    const updatePayload = {
      title: editingTicket.title.trim(),
      category:
        editingTicket.category.trim() || "Other",
      priority: editingTicket.priority,
      status: editingTicket.status,
      assigned_to: editingTicket.assignedTo,
      description:
        editingTicket.description?.trim() || null,
      due_date: editingTicket.dueDate || null,
      area: editingTicket.area?.trim() || null,
      safety_risk:
        editingTicket.safetyRisk || "No",
      last_updated: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("facility_tickets")
      .update(updatePayload)
      .eq("id", ticket.id)
      .select("*")
      .single();

    if (error) {
      console.error(
        "Unable to update ticket:",
        error,
      );

      showMessage(
        `The ticket could not be updated: ${error.message}`,
        "error",
      );

      setIsSaving(false);
      return;
    }

    const updatedTicket = mapTicket(data);
    const activityEntries: ActivityInsert[] = [];

    if (ticket.status !== updatedTicket.status) {
      activityEntries.push({
        ticket_id: ticket.id,
        activity_type: "status",
        message: `Status changed from ${ticket.status} to ${updatedTicket.status}.`,
        previous_value: ticket.status,
        new_value: updatedTicket.status,
        created_by: "Operations",
      });
    }

    if (
      ticket.assignedTo !==
      updatedTicket.assignedTo
    ) {
      activityEntries.push({
        ticket_id: ticket.id,
        activity_type: "assignment",
        message: `Ticket reassigned from ${ticket.assignedTo} to ${updatedTicket.assignedTo}.`,
        previous_value: ticket.assignedTo,
        new_value: updatedTicket.assignedTo,
        created_by: "Operations",
      });
    }

    if (
      ticket.priority !== updatedTicket.priority
    ) {
      activityEntries.push({
        ticket_id: ticket.id,
        activity_type: "priority",
        message: `Priority changed from ${ticket.priority} to ${updatedTicket.priority}.`,
        previous_value: ticket.priority,
        new_value: updatedTicket.priority,
        created_by: "Operations",
      });
    }

    if (
      ticket.dueDate !== updatedTicket.dueDate
    ) {
      activityEntries.push({
        ticket_id: ticket.id,
        activity_type: "due_date",
        message: updatedTicket.dueDate
          ? `Target due date changed to ${updatedTicket.dueDate}.`
          : "Target due date was removed.",
        previous_value:
          ticket.dueDate || "No due date",
        new_value:
          updatedTicket.dueDate ||
          "No due date",
        created_by: "Operations",
      });
    }

    const otherDetailsChanged =
      ticket.title !== updatedTicket.title ||
      ticket.category !== updatedTicket.category ||
      ticket.description !==
        updatedTicket.description ||
      ticket.area !== updatedTicket.area ||
      ticket.safetyRisk !==
        updatedTicket.safetyRisk;

    if (otherDetailsChanged) {
      activityEntries.push({
        ticket_id: ticket.id,
        activity_type: "update",
        message: "Ticket details were updated.",
        created_by: "Operations",
      });
    }

    const activitySaved =
      await recordActivities(activityEntries);

    setTicket(updatedTicket);
    setEditingTicket(updatedTicket);
    setIsEditing(false);
    setIsSaving(false);

    await loadActivities();

    if (!activitySaved) {
      showMessage(
        "Ticket updated, but the activity history could not be recorded.",
        "error",
      );
      return;
    }

    showMessage(
      "Ticket updated successfully.",
      "success",
    );
  }

  async function handleChangeStatus() {
    if (!ticket) {
      return;
    }

    const previousStatus = ticket.status;
    const nextStatus = getNextStatus(
      ticket.status,
    );

    setIsSaving(true);

    const { data, error } = await supabase
      .from("facility_tickets")
      .update({
        status: nextStatus,
        last_updated: new Date().toISOString(),
      })
      .eq("id", ticket.id)
      .select("*")
      .single();

    if (error) {
      console.error(
        "Unable to update ticket status:",
        error,
      );

      showMessage(
        `The status could not be updated: ${error.message}`,
        "error",
      );

      setIsSaving(false);
      return;
    }

    const updatedTicket = mapTicket(data);

    const activitySaved =
      await recordActivities([
        {
          ticket_id: ticket.id,
          activity_type: "status",
          message: `Status changed from ${previousStatus} to ${updatedTicket.status}.`,
          previous_value: previousStatus,
          new_value: updatedTicket.status,
          created_by: "Operations",
        },
      ]);

    setTicket(updatedTicket);
    setEditingTicket(updatedTicket);
    setIsSaving(false);

    await loadActivities();

    if (!activitySaved) {
      showMessage(
        "Status updated, but the activity history could not be recorded.",
        "error",
      );
      return;
    }

    showMessage(
      `Status changed to ${updatedTicket.status}.`,
      "success",
    );
  }

  async function handleAddNote() {
    const trimmedNote = note.trim();
    const trimmedCreatedBy =
      noteCreatedBy.trim() || "Operations";

    if (!trimmedNote) {
      showMessage(
        "Enter a note before submitting.",
        "error",
      );
      return;
    }

    setIsSavingNote(true);

    const { error } = await supabase
      .from("facility_ticket_activity")
      .insert({
        ticket_id: ticketId,
        activity_type: "note",
        message: trimmedNote,
        created_by: trimmedCreatedBy,
      });

    if (error) {
      console.error(
        "Unable to add internal note:",
        error,
      );

      showMessage(
        `The note could not be added: ${error.message}`,
        "error",
      );

      setIsSavingNote(false);
      return;
    }

    setNote("");
    setIsSavingNote(false);

    await loadActivities();

    showMessage(
      "Internal note added successfully.",
      "success",
    );
  }

  async function handleUploadAttachment() {
    if (!selectedFile) {
      showMessage(
        "Choose a file before uploading.",
        "error",
      );
      return;
    }

    const uploader =
      uploadedBy.trim() || "Operations";

    const safeFileName =
      selectedFile.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "_",
      );

    const filePath = `${ticketId}/${Date.now()}-${safeFileName}`;

    setIsUploading(true);

    const { error: uploadError } =
      await supabase.storage
        .from("facility-ticket-files")
        .upload(filePath, selectedFile, {
          contentType:
            selectedFile.type || undefined,
          upsert: false,
        });

    if (uploadError) {
      console.error(
        "Unable to upload file:",
        uploadError,
      );

      showMessage(
        `The file could not be uploaded: ${uploadError.message}`,
        "error",
      );

      setIsUploading(false);
      return;
    }

    const { data: publicUrlData } =
      supabase.storage
        .from("facility-ticket-files")
        .getPublicUrl(filePath);

    const { error: databaseError } =
      await supabase
        .from("facility_ticket_attachments")
        .insert({
          ticket_id: ticketId,
          file_name: selectedFile.name,
          file_path: filePath,
          file_url: publicUrlData.publicUrl,
          file_type: selectedFile.type || null,
          file_size: selectedFile.size,
          attachment_type: attachmentType,
          uploaded_by: uploader,
        });

    if (databaseError) {
      console.error(
        "Unable to save attachment record:",
        databaseError,
      );

      await supabase.storage
        .from("facility-ticket-files")
        .remove([filePath]);

      showMessage(
        `The attachment record could not be saved: ${databaseError.message}`,
        "error",
      );

      setIsUploading(false);
      return;
    }

    await recordActivities([
      {
        ticket_id: ticketId,
        activity_type: "attachment",
        message: `Attachment uploaded: ${selectedFile.name}.`,
        new_value: selectedFile.name,
        created_by: uploader,
      },
    ]);

    setSelectedFile(null);
    setAttachmentType("general");
    setIsUploading(false);

    await Promise.all([
      loadAttachments(),
      loadActivities(),
    ]);

    showMessage(
      "Attachment uploaded successfully.",
      "success",
    );
  }

  async function handleDeleteAttachment(
    attachment: TicketAttachment,
  ) {
    const confirmed = window.confirm(
      `Delete "${attachment.fileName}"?`,
    );

    if (!confirmed) {
      return;
    }

    setDeletingAttachmentId(attachment.id);

    const { error: storageError } =
      await supabase.storage
        .from("facility-ticket-files")
        .remove([attachment.filePath]);

    if (storageError) {
      console.error(
        "Unable to delete attachment file:",
        storageError,
      );

      showMessage(
        `The file could not be deleted: ${storageError.message}`,
        "error",
      );

      setDeletingAttachmentId(null);
      return;
    }

    const { error: databaseError } =
      await supabase
        .from("facility_ticket_attachments")
        .delete()
        .eq("id", attachment.id);

    if (databaseError) {
      console.error(
        "Unable to delete attachment record:",
        databaseError,
      );

      showMessage(
        `The attachment record could not be deleted: ${databaseError.message}`,
        "error",
      );

      setDeletingAttachmentId(null);
      return;
    }

    await recordActivities([
      {
        ticket_id: ticketId,
        activity_type: "attachment",
        message: `Attachment deleted: ${attachment.fileName}.`,
        previous_value: attachment.fileName,
        created_by: "Operations",
      },
    ]);

    setDeletingAttachmentId(null);

    await Promise.all([
      loadAttachments(),
      loadActivities(),
    ]);

    showMessage(
      "Attachment deleted successfully.",
      "success",
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <div className="flex min-h-screen">
          <Sidebar />

          <main className="flex min-w-0 flex-1 items-center justify-center p-6">
            <p className="text-sm font-medium text-slate-500">
              Loading ticket...
            </p>
          </main>
        </div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <div className="flex min-h-screen">
          <Sidebar />

          <main className="flex min-w-0 flex-1 items-center justify-center p-6">
            <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
                Ticket not found
              </p>

              <h1 className="mt-2 text-3xl font-bold">
                We could not find {ticketId}
              </h1>

              <p className="mt-3 text-slate-500">
                This ticket may have been removed
                or the ticket number may be
                incorrect.
              </p>

              <Link
                href="/facility-tickets"
                className="mt-8 inline-block rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Return to Facility Tickets
              </Link>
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
          <TicketHeader
            ticket={ticket}
            onEdit={openEditForm}
          />

          {saveMessage && (
            <div className="px-6 pt-6 lg:px-10">
              <div
                className={`rounded-xl border p-4 text-sm font-semibold ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {saveMessage}
              </div>
            </div>
          )}

          {isEditing && editingTicket && (
            <div className="px-6 pt-6 lg:px-10">
              <TicketEditForm
                ticket={editingTicket}
                isSaving={isSaving}
                onChange={setEditingTicket}
                onSave={handleSaveTicket}
                onCancel={cancelEditing}
              />
            </div>
          )}

          <div className="p-6 lg:p-10">
            <div className="grid gap-6 xl:grid-cols-3">
              <section className="space-y-6 xl:col-span-2">
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
                  <h2 className="text-xl font-bold">
                    Issue Description
                  </h2>

                  <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-600">
                    {ticket.description ||
                      "No description was provided."}
                  </p>
                </article>

                <TicketNotes
                  note={note}
                  createdBy={noteCreatedBy}
                  isSavingNote={isSavingNote}
                  onNoteChange={setNote}
                  onCreatedByChange={
                    setNoteCreatedBy
                  }
                  onSubmit={handleAddNote}
                />

                <TicketAttachments
                  attachments={attachments}
                  selectedFile={selectedFile}
                  attachmentType={attachmentType}
                  uploadedBy={uploadedBy}
                  isUploading={isUploading}
                  isLoading={loadingAttachments}
                  deletingId={
                    deletingAttachmentId
                  }
                  onFileChange={setSelectedFile}
                  onAttachmentTypeChange={
                    setAttachmentType
                  }
                  onUploadedByChange={
                    setUploadedBy
                  }
                  onUpload={
                    handleUploadAttachment
                  }
                  onDelete={
                    handleDeleteAttachment
                  }
                />

                <TicketTimeline
                  ticket={ticket}
                  activities={activities}
                  loadingActivities={
                    loadingActivities
                  }
                />
              </section>

              <aside className="space-y-6">
                <TicketInformation
                  ticket={ticket}
                />

                <TicketQuickActions
                  currentStatus={ticket.status}
                  nextStatus={getNextStatus(
                    ticket.status,
                  )}
                  isSaving={isSaving}
                  onChangeStatus={
                    handleChangeStatus
                  }
                  onEdit={openEditForm}
                />
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}