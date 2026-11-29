import { resolveAttachmentUrl, type ApiAttachment } from "../api";

function formatBytes(size: number): string {
  if (!size) return "";
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

/**
 * Displays complaint evidence attachments (images, videos, and audio notes)
 * served from Supabase storage/database records.
 */
export default function AttachmentGallery({
  attachments,
}: {
  attachments?: ApiAttachment[] | null;
}) {
  if (!attachments || attachments.length === 0) {
    return (
      <div className="small text-muted">
        No photo, video, or audio evidence attached to this grievance.
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        gap: 10,
      }}
    >
      {attachments.map((att) => {
        const src = resolveAttachmentUrl(att.url || `/api/complaints/attachments/${att.id}`);
        const isImage = att.mimeType?.startsWith("image/");
        const isVideo = att.mimeType?.startsWith("video/");
        const isAudio = att.mimeType?.startsWith("audio/");

        return (
          <div
            key={att.id}
            style={{
              background: "#ffffff",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 8,
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            {isImage && (
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${att.originalName} in full size`}
                style={{ display: "block" }}
              >
                <img
                  src={src}
                  alt={att.originalName}
                  style={{
                    width: "100%",
                    height: 115,
                    objectFit: "cover",
                    borderRadius: 6,
                    display: "block",
                    background: "var(--blue-50)",
                  }}
                />
              </a>
            )}

            {isVideo && (
              <video
                controls
                src={src}
                style={{
                  width: "100%",
                  height: 115,
                  borderRadius: 6,
                  background: "#000",
                }}
              />
            )}

            {isAudio && (
              <div style={{ padding: "8px 0" }}>
                <audio controls src={src} style={{ width: "100%" }} />
              </div>
            )}

            {!isImage && !isVideo && !isAudio && (
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="small"
                style={{ color: "var(--navy)", fontWeight: 600 }}
              >
                📄 Open File
              </a>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                color: "var(--text-muted)",
              }}
            >
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                title={att.originalName}
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  color: "var(--navy)",
                  fontWeight: 600,
                }}
              >
                {att.originalName}
              </a>
              {att.size > 0 && (
                <span style={{ flexShrink: 0 }}>{formatBytes(att.size)}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
