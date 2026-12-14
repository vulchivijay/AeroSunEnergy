"use client";

import { Fragment, type FormEvent, type ReactNode } from "react";
import { Mail, Pencil, Trash2, X } from "lucide-react";
import { DigitalNumber } from "@/app/components/ui/DigitalNumber";
import { isRecord } from "./DashboardDataUtils";
import { UserAccessManager } from "./UserAccessManager";

type DashboardRole = "admin" | "operator" | "monitor";
type DashboardRow = Record<string, unknown> & { id?: string };

type DashboardRecordsTableProps = {
  collection: string;
  collectionLabel: string;
  rows: DashboardRow[];
  columns: string[];
  isFormSubmissions: boolean;
  hasActions: boolean;
  canSendEmail: boolean;
  canEditRecords: boolean;
  canDeleteRecords: boolean;
  hasUserAccessControls: boolean;
  role: DashboardRole;
  editingId: string | null;
  replyingEmailId: string | null;
  replyMessage: string;
  sendingEmailId: string | null;
  editJson: string;
  savingRecord: boolean;
  pageCount: number;
  pageNumber: number;
  total: number;
  loading: boolean;
  renderCell: (row: DashboardRow, column: string) => ReactNode;
  onToggleEdit: (row: DashboardRow, id: string, isEditing: boolean) => void;
  onToggleEmailReply: (row: DashboardRow, id: string) => void;
  onReplyMessageChange: (value: string) => void;
  onSendEmail: (event: FormEvent<HTMLFormElement>, id: string) => void;
  onDeleteRecord: (id: string) => void;
  onEditJsonChange: (value: string) => void;
  onSaveRecord: (
    event: FormEvent<HTMLFormElement>,
    mode: "create" | "update",
    id?: string,
  ) => void;
  onAccessSaved: () => void;
  onPageChange: (page: number) => void;
};

export function DashboardRecordsTable({
  collection,
  collectionLabel,
  rows,
  columns,
  isFormSubmissions,
  hasActions,
  canSendEmail,
  canEditRecords,
  canDeleteRecords,
  hasUserAccessControls,
  role,
  editingId,
  replyingEmailId,
  replyMessage,
  sendingEmailId,
  editJson,
  savingRecord,
  pageCount,
  pageNumber,
  total,
  loading,
  renderCell,
  onToggleEdit,
  onToggleEmailReply,
  onReplyMessageChange,
  onSendEmail,
  onDeleteRecord,
  onEditJsonChange,
  onSaveRecord,
  onAccessSaved,
  onPageChange,
}: DashboardRecordsTableProps) {
  const showActions = hasActions || canSendEmail;

  return (
    <>
      <div className="mt-6 overflow-x-auto overscroll-x-contain rounded-xl border border-slate-200" tabIndex={0} aria-label={`${collectionLabel} records table`}>
        <table className="min-w-max w-full text-left text-sm text-slate-800 [&_th]:border-b [&_th]:border-slate-200 [&_td]:border-b [&_td]:border-slate-200 [&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3">
          <thead className="bg-amber-700 uppercase text-white text-xs font-semibold tracking-wide leading-5">
            <tr>
              {columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-4 py-3 font-bold tracking-normal">
                  {isFormSubmissions && column === "payload" ? "Submitted details" : column.replace(/_/g, " ")}
                </th>
              ))}
              {showActions && <th className="whitespace-nowrap px-4 py-3 font-bold tracking-normal">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100">
            {rows.map((row, index) => {
              const id = typeof row.id === "string" ? row.id : "";
              const isEditing = id !== "" && editingId === id;
              const isReplying = id !== "" && replyingEmailId === id;
              const payload = isRecord(row.payload) ? row.payload : null;
              const recipientEmail = typeof payload?.email === "string" ? payload.email : "";
              return (
                <Fragment key={id || `${collection}-${index}`}>
                  <tr className="align-top text-slate-700 odd:bg-white even:bg-emerald-50/70 transition-colors hover:bg-emerald-100/70">
                    {columns.map((column) => (
                      <td key={column} className={`${column === "payload" ? "min-w-[20rem] max-w-[34rem]" : "min-w-[8rem] max-w-[28rem]"} whitespace-normal px-4 py-3`}>
                        <div className="break-words">{renderCell(row, column)}</div>
                      </td>
                    ))}
                    {showActions && (
                      <td className="min-w-[12rem] px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          {canEditRecords && id && (
                            <button
                              type="button"
                              onClick={() => onToggleEdit(row, id, isEditing)}
                              aria-label={isEditing ? "Cancel editing record" : "Edit record"}
                              title={isEditing ? "Cancel editing record" : "Edit record"}
                              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-slate-300 p-0 text-slate-700 hover:bg-slate-50"
                            >
                              {isEditing
                                ? <X className="h-4 w-4" aria-hidden="true" />
                                : <Pencil className="h-4 w-4" aria-hidden="true" />}
                            </button>
                          )}
                          {canDeleteRecords && id && (
                            <button
                              type="button"
                              onClick={() => onDeleteRecord(id)}
                              aria-label="Delete record"
                              title="Delete record"
                              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-rose-200 p-0 text-rose-700 hover:bg-rose-50"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          )}
                          {canSendEmail && id && (
                            <button
                              type="button"
                              disabled={!recipientEmail || sendingEmailId === id}
                              onClick={() => onToggleEmailReply(row, id)}
                              aria-label={!recipientEmail
                                ? "No recipient email available"
                                : isReplying ? "Close email reply" : "Send email"}
                              title={!recipientEmail
                                ? "No recipient email available"
                                : isReplying ? "Close email reply" : "Send email"}
                              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-emerald-200 p-0 text-emerald-800 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isReplying
                                ? <X className="h-4 w-4" aria-hidden="true" />
                                : <Mail className="h-4 w-4" aria-hidden="true" />}
                            </button>
                          )}
                        </div>
                        {hasUserAccessControls && (
                          <UserAccessManager
                            key={`${id}-${String(row.role)}-${String(row.approved)}`}
                            row={row}
                            actorRole={role}
                            onSaved={onAccessSaved}
                          />
                        )}
                      </td>
                    )}
                  </tr>
                  {isEditing && (
                    <tr className="odd:bg-white even:bg-emerald-50/70 transition-colors hover:bg-emerald-100/70">
                      <td colSpan={columns.length + Number(showActions)} className="p-4">
                        <form onSubmit={(event) => onSaveRecord(event, "update", id)} className="max-w-4xl">
                          <label className="grid gap-2 text-slate-800 text-xs sm:text-sm font-semibold tracking-normal leading-5">
                            Update record (JSON)
                            <textarea
                              value={editJson}
                              onChange={(event) => onEditJsonChange(event.target.value)}
                              rows={8}
                              spellCheck={false}
                              placeholder="Enter the updated JSON object."
                              className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs text-slate-800 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 tabular-nums"
                            />
                          </label>
                          <button type="submit" disabled={savingRecord} className="mt-3 min-h-10 rounded-full bg-emerald-800 px-4 text-sm font-bold text-white hover:bg-emerald-900 disabled:opacity-50 tracking-normal">
                            {savingRecord ? "Saving…" : "Save changes"}
                          </button>
                        </form>
                      </td>
                    </tr>
                  )}
                  {isReplying && (
                    <tr className="odd:bg-white even:bg-emerald-50/70">
                      <td colSpan={columns.length + Number(showActions)} className="p-4">
                        <form onSubmit={(event) => onSendEmail(event, id)} className="max-w-3xl space-y-3">
                          <p className="text-sm text-slate-700">
                            To: <span className="font-semibold">{recipientEmail}</span>
                          </p>
                          <label className="grid gap-2 text-sm font-semibold text-slate-800">
                            Message
                            <textarea
                              required
                              maxLength={10_000}
                              rows={5}
                              value={replyMessage}
                              onChange={(event) => onReplyMessageChange(event.target.value)}
                              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-normal text-slate-800 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                            />
                          </label>
                          <button
                            type="submit"
                            disabled={!replyMessage.trim() || sendingEmailId === id}
                            className="min-h-10 rounded-full bg-emerald-800 px-4 text-sm font-bold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {sendingEmailId === id ? "Sending…" : "Send"}
                          </button>
                        </form>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <DigitalNumber value={`${total.toLocaleString()} records · Page ${pageNumber} of ${pageCount}`} />
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={pageNumber <= 1 || loading}
            onClick={() => onPageChange(Math.max(1, pageNumber - 1))}
            className="min-h-10 rounded-full border border-slate-300 px-4 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 tracking-normal"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={pageNumber >= pageCount || loading}
            onClick={() => onPageChange(pageNumber + 1)}
            className="min-h-10 rounded-full border border-slate-300 px-4 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 tracking-normal"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
