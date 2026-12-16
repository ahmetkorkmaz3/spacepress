/** @jsxImportSource react */
import { useEffect, useState } from "react";
import { Mail, Send, X } from "lucide-react";
import { useToast } from "../toast";
import { useBusinessProfile } from "../../lib/business";

export type SendEmailPayload = {
  to: string;
  subject: string;
  message: string;
};

export interface SendEmailModalProps {
  open: boolean;
  onClose: () => void;
  documentType?: "Invoice" | "Estimate" | "Proposal";
  documentNumber?: string;
  /** The client's email on file. Never substitute another address: leave empty so the user types one. */
  recipientEmail?: string;
  recipientName?: string;
  amountFormatted?: string;
  defaultSubject?: string;
  defaultMessage?: string;
  onSent: (payload: SendEmailPayload) => Promise<unknown>;
}

/** Turn an error thrown by apiSend (e.g. `503 Service Unavailable: {"error":"..."}`) into a readable message. */
export function emailErrorMessage(err: unknown): string {
  const text = err instanceof Error ? err.message : String(err ?? "");
  const jsonStart = text.indexOf("{");
  if (jsonStart >= 0) {
    try {
      const parsed = JSON.parse(text.slice(jsonStart)) as { error?: unknown; message?: unknown };
      const msg = parsed.error ?? parsed.message;
      if (typeof msg === "string" && msg.trim()) return msg;
    } catch {
      // not JSON
    }
  }
  return text || "Failed to send email";
}

/** WordPress queues mail after the transaction commits. A queue receipt cannot confirm delivery. */
export function assertEmailAccepted(res: unknown): void {
  const result = res as { email?: { status?: string }; data?: { status?: string }; status?: string } | null;
  const status = result?.email?.status ?? result?.data?.status ?? result?.status;
  if (status !== "queued") throw new Error("WordPress did not confirm that the email was queued.");
}

function buildDefaultSubject(businessName: string, documentType: string, documentNumber: string, amount: string) {
  const what = `${documentType.toLowerCase()}${documentNumber ? ` #${documentNumber}` : ""}${amount ? ` for ${amount}` : ""}`;
  return businessName ? `${businessName} sent you ${what}` : `New ${what}`;
}

function buildDefaultMessage(
  businessName: string,
  documentType: string,
  documentNumber: string,
  amount: string,
  recipientName: string,
) {
  const what = `${documentType.toLowerCase()}${documentNumber ? ` #${documentNumber}` : ""}${amount ? ` for ${amount}` : ""}`;
  const signature = businessName ? `\n\nBest regards,\n${businessName}` : "";
  return `Hi${recipientName ? ` ${recipientName}` : ""},\n\nHere's ${what}.\n\nThank you for your business!${signature}`;
}

export function SendEmailModal({
  open,
  onClose,
  documentType = "Invoice",
  documentNumber = "",
  recipientEmail = "",
  recipientName = "",
  amountFormatted = "",
  defaultSubject,
  defaultMessage,
  onSent,
}: SendEmailModalProps) {
  const toast = useToast();
  const business = useBusinessProfile();
  const businessName = business.name.trim();

  const initialSubject = () => defaultSubject || buildDefaultSubject(businessName, documentType, documentNumber, amountFormatted);
  const initialMessage = () => defaultMessage || buildDefaultMessage(businessName, documentType, documentNumber, amountFormatted, recipientName);

  const [to, setTo] = useState(recipientEmail);
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState(initialMessage);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset the form whenever the dialog opens or the document/recipient changes, so stale values
  // captured on first render (before the client or business profile loaded) never stick.
  useEffect(() => {
    if (!open) return;
    setTo(recipientEmail);
    setSubject(initialSubject());
    setMessage(initialMessage());
    setError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, recipientEmail, recipientName, documentType, documentNumber, amountFormatted, defaultSubject, defaultMessage, businessName]);

  if (!open) return null;

  const handleClose = () => {
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!to.trim()) {
      setError("Please enter a recipient email address.");
      return;
    }
    setSending(true);
    setError(null);
    try {
      const result = await onSent({ to: to.trim(), subject, message });
      assertEmailAccepted(result);
      toast("Queued for delivery", "success");
      handleClose();
    } catch (err) {
      const msg = emailErrorMessage(err);
      setError(msg);
      toast(msg, "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && handleClose()}>
      <div className="modal" style={{ width: 540 }}>
        <div className="modal-head">
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <Mail size={18} style={{ color: "var(--accent)" }} />
            <h3>
              Send {documentType} {documentNumber}
            </h3>
          </div>
          <button type="button" className="icon-x" onClick={handleClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div
                role="alert"
                style={{
                  background: "#fef2f2",
                  border: "1px solid #fecaca",
                  color: "#b91c1c",
                  borderRadius: 6,
                  padding: "10px 12px",
                  fontSize: 13,
                  marginBottom: 12,
                }}
              >
                {error}
              </div>
            )}

            <div className="field">
              <label className="req">To</label>
              <input
                className="input"
                type="email"
                required
                placeholder="client@example.com"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>

            <div className="field">
              <label className="req">Subject</label>
              <input
                className="input"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Personal Message</label>
              <textarea
                className="input"
                style={{ minHeight: 120 }}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <p className="muted">WordPress will include a private link to this {documentType.toLowerCase()}.</p>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary" disabled={sending}>
              <Send size={15} />
              {sending ? "Sending…" : `Send ${documentType}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
