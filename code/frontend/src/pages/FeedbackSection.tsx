import { useState } from "react";
import { renderStarString, submitComplaintFeedbackApi, type ApiFeedback } from "../api";

const RATING_LABELS: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

type FeedbackSectionProps = {
  complaintId: string;
  existingFeedback?: ApiFeedback | null;
  onSubmitted?: (feedback: ApiFeedback) => void | Promise<void>;
  compact?: boolean;
};

/**
 * Interactive post-resolution rating & comment widget for citizens.
 */
export default function FeedbackSection({
  complaintId,
  existingFeedback,
  onSubmitted,
  compact = false,
}: FeedbackSectionProps) {
  const [editing, setEditing] = useState(!existingFeedback);
  const [rating, setRating] = useState<number>(existingFeedback?.rating ?? 0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>(existingFeedback?.comment ?? "");
  const [satisfied, setSatisfied] = useState<boolean>(
    existingFeedback?.isResolvedSatisfied ?? true
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const displayRating = hoverRating || rating;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating < 1 || rating > 5) {
      setError("Please select a rating from 1 to 5 stars.");
      return;
    }

    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      const saved = await submitComplaintFeedbackApi(complaintId, {
        rating,
        comment: comment.trim() || undefined,
        isResolvedSatisfied: satisfied,
      });
      setSuccess("Thank you! Your feedback has been recorded.");
      setEditing(false);
      if (onSubmitted) {
        await onSubmitted(saved);
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Could not submit feedback."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (existingFeedback && !editing) {
    return (
      <div
        style={{
          padding: compact ? 12 : 14,
          borderRadius: 10,
          background: "rgba(97, 177, 95, 0.09)",
          border: "1px solid rgba(97, 177, 95, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              className="small"
              style={{
                fontWeight: 700,
                color: "#2e7d32",
                letterSpacing: "0.4px",
              }}
            >
              CITIZEN RESOLUTION RATING
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 4,
              }}
            >
              <span
                style={{
                  color: "#d97706",
                  fontSize: 18,
                  letterSpacing: 1,
                }}
              >
                {renderStarString(existingFeedback.rating)}
              </span>
              <strong style={{ color: "var(--navy)", fontSize: 13 }}>
                {existingFeedback.rating}/5 ({RATING_LABELS[existingFeedback.rating]})
              </strong>
              <span
                className="small"
                style={{
                  color: existingFeedback.isResolvedSatisfied
                    ? "#2e7d32"
                    : "#ba1a1a",
                  fontWeight: 600,
                }}
              >
                •{" "}
                {existingFeedback.isResolvedSatisfied
                  ? "Satisfied with resolution"
                  : "Needs follow-up"}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setRating(existingFeedback.rating);
              setComment(existingFeedback.comment ?? "");
              setSatisfied(existingFeedback.isResolvedSatisfied);
              setSuccess("");
              setError("");
              setEditing(true);
            }}
          >
            ✎ Update Rating
          </button>
        </div>

        {existingFeedback.comment && (
          <p
            className="small"
            style={{
              margin: "8px 0 0",
              color: "var(--text-body)",
              background: "#ffffff",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid var(--border)",
            }}
          >
            “{existingFeedback.comment}”
          </p>
        )}

        {success && (
          <p
            className="small"
            style={{ margin: "6px 0 0", color: "#2e7d32", fontWeight: 600 }}
          >
            ✓ {success}
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: compact ? 12 : 14,
        borderRadius: 10,
        background: "var(--blue-50)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        <div
          className="small text-muted"
          style={{ fontWeight: 700, letterSpacing: "0.4px" }}
        >
          RATE THIS RESOLUTION
        </div>
        {displayRating > 0 && (
          <span className="small" style={{ color: "var(--navy)", fontWeight: 700 }}>
            {displayRating}/5 — {RATING_LABELS[displayRating]}
          </span>
        )}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginBottom: 10,
        }}
        role="radiogroup"
        aria-label="Resolution rating out of 5 stars"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= displayRating;
          return (
            <button
              key={star}
              type="button"
              onClick={() => {
                setRating(star);
                setError("");
              }}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              aria-checked={rating === star}
              role="radio"
              style={{
                fontSize: 24,
                lineHeight: 1,
                padding: "4px 6px",
                borderRadius: 6,
                background: active ? "#fef3c7" : "#ffffff",
                color: active ? "#d97706" : "#cbd5e1",
                border: active ? "1px solid #fcd34d" : "1px solid var(--border)",
                cursor: "pointer",
                transition: "transform 0.1s ease",
              }}
            >
              ★
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 10,
        }}
      >
        <span className="small text-body" style={{ fontWeight: 600 }}>
          Issue resolved satisfactorily?
        </span>
        <button
          type="button"
          onClick={() => setSatisfied(true)}
          className="btn btn-sm"
          style={{
            padding: "4px 10px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            background: satisfied ? "#dcfce7" : "#ffffff",
            color: satisfied ? "#166534" : "var(--text-body)",
            border: satisfied ? "1px solid #86efac" : "1px solid var(--border)",
          }}
        >
          ✓ Yes, Resolved
        </button>
        <button
          type="button"
          onClick={() => setSatisfied(false)}
          className="btn btn-sm"
          style={{
            padding: "4px 10px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            background: !satisfied ? "#ffdad6" : "#ffffff",
            color: !satisfied ? "#ba1a1a" : "var(--text-body)",
            border: !satisfied ? "1px solid #fca5a5" : "1px solid var(--border)",
          }}
        >
          ✕ Not Satisfied
        </button>
      </div>

      <textarea
        rows={compact ? 2 : 3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share optional feedback on work quality or response speed..."
        maxLength={500}
        aria-label="Feedback comment"
        style={{
          width: "100%",
          padding: "8px 10px",
          borderRadius: 6,
          border: "1px solid #cbd5e1",
          fontSize: 13,
          fontFamily: "inherit",
          resize: "vertical",
          background: "#ffffff",
        }}
      />

      {error && (
        <p className="complaint-error" role="alert" style={{ marginTop: 8 }}>
          {error}
        </p>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 8,
          marginTop: 10,
        }}
      >
        {existingFeedback && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setEditing(false);
              setError("");
            }}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="btn btn-navy btn-sm"
          disabled={submitting}
        >
          {submitting
            ? "Submitting..."
            : existingFeedback
            ? "Update Feedback"
            : "Submit Feedback"}
        </button>
      </div>
    </form>
  );
}
