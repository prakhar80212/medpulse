export default function TopAppBar({ userName = "Dr. Sarah Chen", userRole = "Clinical Director" }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 32px",
        height: 64,
        background: "rgba(255,255,255,0.9)",
        borderBottom: "1px solid #E2E8F0",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 10,
        flexShrink: 0,
      }}
    >
      {/* Left: Search + Shortcut */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 16 }}>
        {/* Search Input */}
        <div style={{ position: "relative", width: 384 }}>
          <svg
            style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }}
            width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth={2}
          >
            <circle cx={11} cy={11} r={8} /><line x1={21} y1={21} x2={16.65} y2={16.65} />
          </svg>
          <input
            type="text"
            placeholder="Search facilities, clinicians, or review IDs..."
            style={{
              width: "100%",
              height: 36,
              padding: "9px 16px 10px 40px",
              background: "#F1F5F9",
              border: "none",
              borderRadius: 9999,
              fontSize: 14,
              fontFamily: "Inter, sans-serif",
              color: "#6B7280",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Keyboard Shortcut Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "4px 12px",
            background: "#F8FAFC",
            border: "1px solid #E2E8F0",
            borderRadius: 9999,
            whiteSpace: "nowrap",
          }}
        >
          <svg width={9.33} height={9.33} viewBox="0 0 24 24" fill="#64748B">
            <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm-9 5H9V7h2v2zm0 4H9v-2h2v2zm4-4h-2V7h2v2zm0 4h-2v-2h2v2zm2-8v2h-2V5h2zm-8 0v2H7V5h2zM5 7H3V5h2v2zm0 4H3V9h2v2zm0 4H3v-2h2v2zm14 2h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
          </svg>
          <span style={{ fontSize: 10, fontWeight: 700, color: "#64748B", fontFamily: "Inter, sans-serif", letterSpacing: 0.5 }}>
            LAST SYNCED: 2M AGO
          </span>
        </div>
      </div>

      {/* Right: Notification + User */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 16 }}>
        {/* Notification Bell */}
        <div style={{ position: "relative", padding: 8, borderRadius: 9999, cursor: "pointer" }}>
          <svg width={16} height={20} viewBox="0 0 24 24" fill="#64748B">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="#64748B" strokeWidth={2} fill="none" strokeLinecap="round"/>
          </svg>
          <span
            style={{
              position: "absolute",
              width: 8,
              height: 8,
              right: 8,
              top: 8,
              background: "#BA1A1A",
              border: "2px solid #fff",
              borderRadius: 9999,
              display: "block",
            }}
          />
        </div>

        {/* Divider + User Info */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            paddingLeft: 16,
            borderLeft: "1px solid #E2E8F0",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", fontFamily: "Inter, sans-serif", lineHeight: "20px" }}>
              {userName}
            </span>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "#64748B",
                fontFamily: "Inter, sans-serif",
                letterSpacing: 0.5,
                textTransform: "uppercase",
                lineHeight: "15px",
              }}
            >
              {userRole}
            </span>
          </div>

          {/* Avatar */}
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 9999,
              background: "linear-gradient(135deg, #379B91, #2a7a71)",
              boxShadow: "0 0 0 2px rgba(0,71,141,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 700,
              color: "#fff",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {userName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
        </div>
      </div>
    </div>
  );
}
