import type { ChangeEvent } from "react";

import type { TicketAttachment } from "./types";
import { formatDateTime } from "./utils";

type Props = {
  attachments: TicketAttachment[];
  selectedFile: File | null;
  attachmentType: string;
  uploadedBy: string;
  isUploading: boolean;
  isLoading: boolean;
  deletingId: string | null;
  onFileChange: (file: File | null) => void;
  onAttachmentTypeChange: (value: string) => void;
  onUploadedByChange: (value: string) => void;
  onUpload: () => void;
  onDelete: (attachment: TicketAttachment) => void;
};

function formatFileSize(bytes?: number | null) {
  if (!bytes) {
    return "";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isImage(fileType?: string | null) {
  return Boolean(fileType?.startsWith("image/"));
}

export default function TicketAttachments({
  attachments,
  selectedFile,
  attachmentType,
  uploadedBy,
  isUploading,
  isLoading,
  deletingId,
  onFileChange,
  onAttachmentTypeChange,
  onUploadedByChange,
  onUpload,
  onDelete,
}: Props) {
  function handleFileInput(event: ChangeEvent<HTMLInputElement>) {
    onFileChange(event.target.files?.[0] || null);
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
      <div>
        <h2 className="text-xl font-bold">Attachments</h2>

        <p className="mt-1 text-sm text-slate-500">
          Upload photos, vendor quotes, invoices, warranties, and repair
          documents.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="text-sm font-semibold">Choose File</span>

          <input
            type="file"
            accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
            onChange={handleFileInput}
            className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
          />

          {selectedFile && (
            <p className="mt-2 text-xs text-slate-500">
              Selected: {selectedFile.name} ·{" "}
              {formatFileSize(selectedFile.size)}
            </p>
          )}
        </label>

        <label className="block">
          <span className="text-sm font-semibold">Attachment Type</span>

          <select
            value={attachmentType}
            onChange={(event) =>
              onAttachmentTypeChange(event.target.value)
            }
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
          >
            <option value="general">General</option>
            <option value="before_photo">Before Photo</option>
            <option value="after_photo">After Photo</option>
            <option value="vendor_quote">Vendor Quote</option>
            <option value="invoice">Invoice</option>
            <option value="warranty">Warranty</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold">Uploaded By</span>

          <input
            type="text"
            value={uploadedBy}
            onChange={(event) =>
              onUploadedByChange(event.target.value)
            }
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
          />
        </label>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          disabled={!selectedFile || isUploading}
          onClick={onUpload}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isUploading ? "Uploading..." : "Upload File"}
        </button>
      </div>

      <div className="mt-8 border-t border-slate-200 pt-6">
        {isLoading ? (
          <p className="text-sm text-slate-500">
            Loading attachments...
          </p>
        ) : attachments.length === 0 ? (
          <p className="text-sm text-slate-500">
            No files have been attached yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                {isImage(attachment.fileType) && (
                  <a
                    href={attachment.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={attachment.fileUrl}
                      alt={attachment.fileName}
                      className="h-48 w-full object-cover"
                    />
                  </a>
                )}

                <div className="p-4">
                  <a
                    href={attachment.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {attachment.fileName}
                  </a>

                  <p className="mt-2 text-xs text-slate-500">
                    {attachment.attachmentType.replaceAll("_", " ")}
                    {attachment.fileSize
                      ? ` · ${formatFileSize(attachment.fileSize)}`
                      : ""}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Uploaded by {attachment.uploadedBy} ·{" "}
                    {formatDateTime(attachment.createdAt)}
                  </p>

                  <button
                    type="button"
                    disabled={deletingId === attachment.id}
                    onClick={() => onDelete(attachment)}
                    className="mt-4 text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
                  >
                    {deletingId === attachment.id
                      ? "Deleting..."
                      : "Delete Attachment"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}