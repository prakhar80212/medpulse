import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopAppBar from "../components/TopAppBar";
import starsIcon from "../assets/stars.png";

// ── Data ──────────────────────────────────────────────────────────────────────
const REVIEWS = [
  {
    id: 1,
    name: "Sarah J. Williams",
    quote: '"Wait time was over 45 minutes today despite having an appointment. The front desk staff..."',
    rating: 2,
    date: "Oct 24, 2023",
    facility: "Pacific Dental •\nSeattle Main",
    aiDraft: "Dear Sarah, we sincerely apologize for the wait time you experienced. We value your punctuality and are looking into our scheduling...",
    status: "Pending",
    statusBg: "#FFE4C8",
    statusColor: "#B45309",
    borderColor: "#DC2626",
    rowBg: "#FEF2F2",
    actions: ["x", "edit", "reply"],
    showAiDraft: true,
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    quote: '"Excellent professional service. The clinical environment is top-tier and the staff are..."',
    rating: 4,
    date: "Oct 23, 2023",
    facility: "Midwest Health •\nChicago Loop",
    aiDraft: "Thank you for your kind words, Michael! We're thrilled to...",
    status: "Replied",
    statusBg: "#D1FAE5",
    statusColor: "#065F46",
    borderColor: "#E5E7EB",
    rowBg: "#fff",
    actions: ["check", "eye"],
    showAiDraft: false,
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    quote: '"The doctor was great but finding parking was a nightmare. Give yourself an extra 15 minutes."',
    rating: 3,
    date: "Oct 22, 2023",
    facility: "Midwest Health •\nAustin North",
    aiDraft: "Hi Elena, glad you liked the care! We are currently...",
    status: "Approved",
    statusBg: "#DBEAFE",
    statusColor: "#1E40AF",
    borderColor: "#E5E7EB",
    rowBg: "#fff",
    actions: ["calendar", "edit", "reply"],
    showAiDraft: false,
  },
];

// ── Star Rating ───────────────────────────────────────────────────────────────
function Stars({ rating, max = 5 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[...Array(max)].map((_, i) => (
        <svg key={i} width={12} height={12} viewBox="0 0 24 24" fill={i < rating ? "#F59E0B" : "#D1D5DB"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

// ── Status Badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status, bg, color }) {
  return (
    <span style={{ display: "inline-block", background: bg, color, fontSize: 12, fontWeight: 600, padding: "3px 12px", borderRadius: 9999, whiteSpace: "nowrap" }}>
      {status}
    </span>
  );
}

// ── Action Icons ──────────────────────────────────────────────────────────────
const btnStyle = { padding: 6, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6 };

function ActionButton({ type }) {
  const icons = {
    x: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth={2.5}><line x1={18} y1={6} x2={6} y2={18} /><line x1={6} y1={6} x2={18} y2={18} /></svg>,
    edit: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2}><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>,
    check: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2}><polyline points="20 6 9 17 4 12" /></svg>,
    eye: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx={12} cy={12} r={3} /></svg>,
    calendar: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2}><rect x={3} y={4} width={18} height={18} rx={2} ry={2} /><line x1={16} y1={2} x2={16} y2={6} /><line x1={8} y1={2} x2={8} y2={6} /><line x1={3} y1={10} x2={21} y2={10} /></svg>,
  };
  return icons[type] ? <button style={btnStyle}>{icons[type]}</button> : null;
}

// ── Review Row ────────────────────────────────────────────────────────────────
function ReviewRow({ review, isFirst }) {
  const tdBase = { display: "flex", alignItems: "flex-start", padding: 16, boxSizing: "border-box" };
  return (
    <tr style={{ display: "flex", flexDirection: "row", width: "100%", minWidth: 928, background: review.rowBg, borderBottom: "1px solid #F3F4F6", boxSizing: "border-box" }}>
      <td style={{ ...tdBase, flex: 2.2, borderLeft: `3px solid ${isFirst ? "#DC2626" : "#E5E7EB"}`, flexDirection: "column" }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: "#111827", marginBottom: 4 }}>{review.name}</div>
        <div style={{ fontSize: 13, color: "#6B7280", lineHeight: "18px", fontStyle: "italic" }}>{review.quote}</div>
      </td>
      <td style={{ ...tdBase, flex: 1.3, flexDirection: "column" }}>
        <Stars rating={review.rating} />
        <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginTop: 4 }}>{review.date}</div>
        <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2, whiteSpace: "pre-line" }}>{review.facility}</div>
      </td>
      <td style={{ ...tdBase, flex: 1.8, flexDirection: "column" }}>
        <div style={{ position: "relative", width: "100%" }}>
          {review.showAiDraft && (
            <div style={{ position: "absolute", top: -8, left: 0, background: "#1E3A5F", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 4, letterSpacing: 0.5, textTransform: "uppercase", zIndex: 1 }}>
              AI DRAFT
            </div>
          )}
          <div style={{ fontSize: 12, color: "#374151", lineHeight: "18px", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden", paddingTop: review.showAiDraft ? 14 : 0 }}>
            {review.aiDraft}
          </div>
        </div>
      </td>
      <td style={{ ...tdBase, flex: 1, alignItems: "center" }}>
        <StatusBadge status={review.status} bg={review.statusBg} color={review.statusColor} />
      </td>
      <td style={{ ...tdBase, flex: 1, alignItems: "center", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {review.actions.map((a, i) => <ActionButton key={i} type={a} />)}
          {review.actions.includes("reply") && (
            <button style={{ padding: "8px 16px", background: "#379B91", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap" }}>
              Reply Now
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function ReviewHub() {
  const [page, setPage] = useState(1);
  const totalPages = 125;

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F9FAFB", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}>
      <Sidebar />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
        <TopAppBar />
        <main style={{ flex: 1, overflowY: "auto", padding: "32px 40px", boxSizing: "border-box" }}>

          {/* Header */}
          <div style={{ marginBottom: 20 }}>
            <h1 style={{ fontWeight: 800, fontSize: 28, color: "#111827", margin: 0, marginBottom: 6 }}>Review Hub</h1>
            <p style={{ fontSize: 14, color: "#6B7280", margin: 0, lineHeight: "20px", maxWidth: 480 }}>
              Manage your organization's reputation across 12 clusters and 48 clinical branches with AI-assisted sentiment analysis and one-click responses.
            </p>
          </div>

          {/* Filters Bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: 0.5 }}>FILTERS</span>
            {["All Clusters", "All Branches", "Rating: All", "Sentiment: All"].map((f) => (
              <div key={f} style={{ position: "relative" }}>
                <select defaultValue={f} style={{ appearance: "none", height: 36, padding: "0 30px 0 12px", background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", cursor: "pointer", outline: "none", fontFamily: "inherit" }}>
                  <option>{f}</option>
                </select>
                <svg style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            ))}
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <button style={{ padding: "8px 16px", background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, fontWeight: 500, color: "#374151", cursor: "pointer" }}>Clear</button>
              <button style={{ padding: "8px 18px", background: "#379B91", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer" }}>Apply Filters</button>
            </div>
          </div>

          {/* Table */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5E7EB", overflow: "hidden", marginBottom: 24 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", display: "block" }}>
              <thead>
                <tr style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  padding: 0,
                  width: "100%",
                  minWidth: 928,
                  height: 56,
                  alignSelf: "stretch",
                  flexGrow: 0,
                  borderBottom: "1px solid #F3F4F6",
                  boxSizing: "border-box",
                }}>
                  {[
                    { label: "REVIEWER & COMMENT", flex: 2.2 },
                    { label: "RATING & INFO",       flex: 1.3 },
                    { label: "AI SUGGESTED REPLY",  flex: 1.8 },
                    { label: "STATUS",              flex: 1 },
                    { label: "ACTIONS",             flex: 1, align: "right" },
                  ].map(({ label, flex, align }) => (
                    <th key={label} style={{
                      flex,
                      display: "flex",
                      alignItems: "flex-start",
                      padding: "16px 16px 0",
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#9CA3AF",
                      letterSpacing: 0.8,
                      textAlign: align || "left",
                      justifyContent: align === "right" ? "flex-end" : "flex-start",
                      whiteSpace: "nowrap",
                      boxSizing: "border-box",
                    }}>
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {REVIEWS.map((r, i) => <ReviewRow key={r.id} review={r} isFirst={i === 0} />)}
              </tbody>
            </table>

            {/* Pagination */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderTop: "1px solid #F3F4F6" }}>
              <span style={{ fontSize: 13, color: "#6B7280" }}>Showing 1-10 of 1,248 reviews</span>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} style={{ ...btnStyle, border: "1px solid #E5E7EB", padding: "6px 10px" }}>
                  <svg width={6} height={10} viewBox="0 0 7 12" fill="none" stroke="#374151" strokeWidth={2}><path d="M6 1L1 6l5 5" /></svg>
                </button>
                {[1, 2, 3, "...", 125].map((p, i) => (
                  <button key={i} onClick={() => typeof p === "number" && setPage(p)} style={{ width: 32, height: 32, borderRadius: 8, border: page === p ? "none" : "1px solid #E5E7EB", background: page === p ? "#1E3A5F" : "#fff", color: page === p ? "#fff" : "#379B91", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} style={{ ...btnStyle, border: "1px solid #E5E7EB", padding: "6px 10px" }}>
                  <svg width={6} height={10} viewBox="0 0 7 12" fill="none" stroke="#374151" strokeWidth={2}><path d="M1 1l5 5-5 5" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bento Cards */}
          <div style={{ display: "flex", gap: 24 }}>
            {/* Clinical Sentiment Analysis */}
            <div style={{ flex: 1, background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #E5E7EB", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <img 
                    src={starsIcon} 
                    alt="stars" 
                    style={{ width: '22px', height: '22px' }} 
                    />
                <span style={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>Clinical Sentiment Analysis</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 40, color: "#379B91", lineHeight: "44px", marginBottom: 4 }}>84%</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 12 }}>POSITIVE PATIENT SENTIMENT</div>
              <div style={{ position: "relative", height: 8, background: "#E5E7EB", borderRadius: 9999, marginBottom: 16 }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "84%", background: "#379B91", borderRadius: 9999 }} />
              </div>
              <p style={{ fontSize: 13, color: "#6B7280", lineHeight: "20px", margin: 0 }}>
                Your "Wait Time" mentions have decreased by 12% following the implementation of the new digital check-in system.
              </p>
            </div>

            {/* Response Speed */}
            <div style={{ width: 260, flexShrink: 0, background: "#379B91", borderRadius: 16, padding: 28, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18, color: "#fff", marginBottom: 4 }}>Response Speed</div>
                <div style={{ fontSize: 12, color: "#fff", fontStyle: "italic" }}>Global Organization Benchmark</div>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 52, color: "#fff", letterSpacing: -2, lineHeight: "56px" }}>1.2h</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                  <svg width={10} height={6} viewBox="0 0 10 6" fill="#34D399"><path d="M0 6L5 0L10 6H0Z" /></svg>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#34D399" }}>~ 18% faster than last month</span>
                </div>
              </div>
              <button style={{ width: "100%", padding: "10px 0", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, color: "#fff", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                View Report
              </button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
