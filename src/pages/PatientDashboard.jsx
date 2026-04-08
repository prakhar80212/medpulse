import TopAppBar from "../components/TopAppBar";
import Sidebar from "../components/Sidebar";
import starsIcon from "../assets/stars.png";
import docImg from "../assets/docimg.png";

const THEME = "#379B91";
const THEME_DARK = "#2a7a71";
const THEME_LIGHT = "#e8f5f4";

// ── tiny helpers ──────────────────────────────────────────────────────────────
function Badge({ children, color = THEME }) {
  return (
    <span
      style={{
        background: color,
        color: "#fff",
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 1,
        padding: "2px 8px",
        borderRadius: 4,
      }}
    >
      {children}
    </span>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, subColor }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        padding: "18px 22px",
        flex: 1,
        minWidth: 0,
        boxShadow: "0 1px 4px rgba(0,0,0,.06)",
      }}
    >
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "#9ca3af", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, color: "#111827", display: "flex", alignItems: "center", gap: 6 }}>
        {value}
        {sub && (
          <span style={{ fontSize: 12, fontWeight: 600, color: subColor || "#10b981" }}>{sub}</span>
        )}
      </div>
    </div>
  );
}

// ── Donut Chart (SVG) ─────────────────────────────────────────────────────────
function DonutChart({ positive = 78, neutral = 15, critical = 7 }) {
  const r = 70, cx = 90, cy = 90, stroke = 18;
  const circ = 2 * Math.PI * r;
  const gap = 3;
  const segments = [
    { pct: positive, color: THEME },
    { pct: neutral, color: "#3b82f6" },
    { pct: critical, color: "#ef4444" },
  ];
  let offset = 0;
  const arcs = segments.map((s) => {
    const len = (s.pct / 100) * circ - gap;
    const arc = { ...s, dasharray: `${len} ${circ - len}`, offset };
    offset += (s.pct / 100) * circ;
    return arc;
  });

  return (
    <svg width={180} height={180} viewBox="0 0 180 180">
      {arcs.map((a, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={a.color}
          strokeWidth={stroke}
          strokeDasharray={a.dasharray}
          strokeDashoffset={-a.offset}
          transform="rotate(-90 90 90)"
          strokeLinecap="butt"
        />
      ))}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize={28} fontWeight={800} fill="#111827">
        4.8
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize={10} fontWeight={600} fill="#9ca3af">
        GLOBAL AVG
      </text>
    </svg>
  );
}

// ── Sparkline (SVG area) ──────────────────────────────────────────────────────
function Sparkline() {
  const pts = [
    [0, 60], [60, 45], [120, 38], [180, 22], [240, 18], [300, 28],
    [360, 14], [420, 30], [480, 28], [540, 50], [600, 35], [700, 55],
  ];
  const w = 720, h = 130;
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const area = `${path} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={130} preserveAspectRatio="none">
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={THEME} stopOpacity={0.22} />
          <stop offset="100%" stopColor={THEME} stopOpacity={0.01} />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sg)" />
      <path d={path} fill="none" stroke={THEME} strokeWidth={3} strokeLinejoin="round" />
    </svg>
  );
}

// ── Regional Heatmap ──────────────────────────────────────────────────────────
const heatColors = [
  ["#bbf7d0", "#bbf7d0", "#fca5a5", "#fcd34d"],
  ["#bbf7d0", "#991b1b", "#bbf7d0", "#fcd34d"],
  ["#166534", "#bbf7d0", "#bbf7d0", "#fca5a5"],
];

function Heatmap() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 5, marginBottom: 10 }}>
        {heatColors.map((row, ri) =>
          row.map((c, ci) => (
            <div
              key={`${ri}-${ci}`}
              style={{ background: c, borderRadius: 8, height: 38 }}
            />
          ))
        )}
      </div>
      <div style={{ display: "flex", gap: 12, fontSize: 10, color: "#6b7280", fontWeight: 600, letterSpacing: 0.5 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: "#fca5a5" }} />
          CRITICAL AREAS
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: "#fcd34d" }} />
          HIGH SAT
        </span>
      </div>
    </div>
  );
}

// ── Clinician row ─────────────────────────────────────────────────────────────
function ClinicianRow({ name, dept, branch, rating, reviews, trend }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #f3f4f6" }}>
      <img
        src={docImg}
        alt={name}
        style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#111827" }}>{name}</div>
        <div style={{ fontSize: 11, color: "#9ca3af" }}>{dept} • {branch}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontWeight: 800, fontSize: 15, color: THEME }}>{rating}</div>
        <div style={{ fontSize: 11, color: "#9ca3af" }}>{reviews} Reviews</div>
      </div>
      {trend && (
        <div
          style={{
            width: 6, height: 20, borderRadius: 3,
            background: `linear-gradient(to top, ${THEME_LIGHT}, ${THEME})`,
            marginLeft: 4,
          }}
        />
      )}
    </div>
  );
}

// ── Priority Card ─────────────────────────────────────────────────────────────
function PriorityCard({ type, branch, time, quote, signal, signalColor, actions }) {
  const colors = { URGENT: "#ef4444", WARNING: "#f59e0b" };
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        padding: 18,
        boxShadow: "0 1px 4px rgba(0,0,0,.07)",
        marginBottom: 12,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: colors[type] || THEME, letterSpacing: 0.5 }}>
          {type} • {branch}
        </span>
        <span style={{ fontSize: 11, color: "#9ca3af" }}>{time}</span>
      </div>
      <p style={{ fontWeight: 700, fontSize: 14, color: "#111827", margin: "0 0 8px" }}>"{quote}"</p>
      {signal && (
        <div
          style={{
            background: signalColor || "#fef2f2",
            borderRadius: 8,
            padding: "6px 10px",
            fontSize: 12,
            color: "#b91c1c",
            marginBottom: 12,
          }}
        >
          {signal}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {actions.map((a, i) => (
          <button
            key={i}
            style={{
              padding: "9px 14px",
              borderRadius: 9,
              border: i === 0 ? "none" : `1px solid #e5e7eb`,
              background: i === 0 ? THEME : "#fff",
              color: i === 0 ? "#fff" : "#374151",
              fontWeight: 700,
              fontSize: 12,
              cursor: "pointer",
              letterSpacing: 0.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            {a.icon && <span>{a.icon}</span>}
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── AI Intelligence Card ──────────────────────────────────────────────────────
function AIIntelCard() {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        padding: 18,
        boxShadow: "0 1px 4px rgba(0,0,0,.07)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: "#111827" }}>AI Intelligence</div>
        <span
          style={{
            background: "#f3f4f6",
            fontSize: 10,
            fontWeight: 700,
            color: "#6b7280",
            padding: "2px 8px",
            borderRadius: 4,
            letterSpacing: 0.5,
          }}
        >
          PREDICTIVE
        </span>
      </div>
      <div
        style={{
          background: "#fffbeb",
          borderRadius: 10,
          padding: 14,
          marginBottom: 14,
          borderLeft: "3px solid #f59e0b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 16 }}>⚠️</span>
          <span style={{ fontWeight: 700, fontSize: 13, color: "#92400e" }}>Branch 07 Forecast</span>
        </div>
        <p style={{ fontSize: 12, color: "#78350f", margin: 0, lineHeight: 1.5 }}>
          Predictive Alert: Branch 07 likely to see 15% increase in complaints based on recent trend of "Wait Time" mentions.
        </p>
      </div>
      <button
        style={{
          width: "100%",
          padding: "9px 14px",
          background: "transparent",
          border: `1px solid ${THEME}`,
          borderRadius: 9,
          color: THEME,
          fontWeight: 700,
          fontSize: 12,
          cursor: "pointer",
          letterSpacing: 0.5,
        }}
      >
        ALLOCATE STAFFING SUPPORT
      </button>
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        height: "100vh",
        background: "#f4f6f9",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      <Sidebar />

      {/* ── Right Column ── */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
        <TopAppBar />
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

      {/* ── Main ── */}
      <main style={{ flex: 1, overflowY: "auto", padding: "28px 28px 28px 24px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Badge color={THEME}>GLOBAL OPERATIONS</Badge>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: "#111827", margin: 0 }}>
              Patient Satisfaction Pulse
            </h1>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                border: "1px solid #e5e7eb",
                background: "#fff",
                color: "#374151",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              ≡ Filter
            </button>
            <button
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                border: "none",
                background: THEME,
                color: "#fff",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              ↑ Export
            </button>
          </div>
        </div>

        {/* Stat Row */}
        <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
          <StatCard label="TOTAL REVIEWS" value="1,284" sub="+12" subColor="#10b981" />
          <StatCard label="POSITIVE MIX" value="73.4%" sub="↗" subColor={THEME} />
          <StatCard
            label="CRITICAL (ALERT)"
            value={<span style={{ color: "#ef4444" }}>86</span>}
            sub="-4.2%"
            subColor="#ef4444"
          />
          <StatCard label="AVG RES. TIME" value="1.4h" sub="⚡" subColor="#3b82f6" />
          <StatCard label="AUTOMATION RATE" value="92%" />
          <StatCard
            label="QA SCORE"
            value={<span style={{ display: "flex", alignItems: "center", gap: 4 }}>4.92 <span style={{ color: "#f59e0b", fontSize: 18 }}>★</span></span>}
          />
        </div>

        {/* Middle Row */}
        <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
          {/* Live Engagement */}
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 22,
              flex: 2,
              boxShadow: "0 1px 4px rgba(0,0,0,.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, fontSize: 16, color: "#111827" }}>Live Engagement Volume</span>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 16 }}>Real-time incoming review stream (Last 24h)</div>
            <Sparkline />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#9ca3af", marginTop: 8 }}>
              {["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "23:59"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>

          {/* Sentiment Mix */}
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 22,
              flex: 1,
              boxShadow: "0 1px 4px rgba(0,0,0,.06)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 16, color: "#111827", marginBottom: 14, alignSelf: "flex-start" }}>
              Sentiment Mix
            </div>
            <DonutChart />
            <div style={{ marginTop: 16, width: "100%" }}>
              {[
                { label: "Positive", pct: "78%", color: THEME },
                { label: "Neutral", pct: "15%", color: "#3b82f6" },
                { label: "Critical", pct: "7%", color: "#ef4444" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "5px 0" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#374151" }}>
                    <span
                      style={{
                        width: 10, height: 10, borderRadius: "50%",
                        background: s.color, display: "inline-block",
                      }}
                    />
                    {s.label}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: s.label === "Critical" ? "#ef4444" : "#111827" }}>
                    {s.pct}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div style={{ display: "flex", gap: 14 }}>
          {/* AI Intelligence */}
          <div style={{ flex: 1 }}>
            <AIIntelCard />
          </div>

          {/* Clinician Performance */}
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 22,
              flex: 1,
              boxShadow: "0 1px 4px rgba(0,0,0,.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontWeight: 800, fontSize: 15, color: "#111827" }}>Clinician Performance</span>
              <Badge color={THEME}>TOP RATED</Badge>
            </div>
            {[
              { name: "Dr. Aris Gupta", dept: "Cardiology", branch: "Br. 03", rating: "4.98", reviews: 92 },
              { name: "Dr. Elena Smith", dept: "Pediatrics", branch: "Br. 12", rating: "4.95", reviews: 114 },
              { name: "Dr. Marcus Wong", dept: "Orthopedics", branch: "Br. 05", rating: "4.92", reviews: 87 },
            ].map((c) => (
              <ClinicianRow key={c.name} {...c} trend />
            ))}
          </div>

          {/* Regional Heatmap */}
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 22,
              flex: 1,
              boxShadow: "0 1px 4px rgba(0,0,0,.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#111827" }}>Regional Sentiment</div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#111827" }}>Heatmap</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", letterSpacing: 0.5 }}>● LIVE HOTSPOTS</span>
            </div>
            <Heatmap />
          </div>
        </div>
      </main>

      {/* ── Right Panel ── */}
      <aside
        style={{
          width: 320,
          background: "#f8fafc",
          borderLeft: "1px solid #f0f0f0",
          padding: "24px 18px",
          overflowY: "auto",
          flexShrink: 0,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <span style={{ fontWeight: 800, fontSize: 17, color: "#111827" }}>Critical Priority</span>
          <span
            style={{
              background: "#ef4444",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
              padding: "3px 10px",
              borderRadius: 6,
              letterSpacing: 0.5,
            }}
          >
            4 ACTIVE
          </span>
        </div>

        {/* Priority Cards */}
        <PriorityCard
          type="URGENT"
          branch="BRANCH 07"
          time="2m ago"
          quote="Wait time exceeded 3 hours at ER reception..."
          signal="AI Signal: Mentions legal standard (EMTALA) – High Risk."
          signalColor="#fef2f2"
          actions={[
            { icon: "✦", label: "GENERATE AI RESPONSE" },
            { icon: "🔔", label: "NOTIFY REGIONAL MANAGER" },
          ]}
        />

        <PriorityCard
          type="WARNING"
          branch="BRANCH 12"
          time="1h ago"
          quote="Pharmacy staff were slightly abrupt today."
          signal={null}
          actions={[
            { icon: "✓", label: "ACKNOWLEDGE & SCHEDULE" },
          ]}
        />

        {/* AI Executive Summary */}
        <div
          style={{
            background: "#fff",
            borderRadius: 14,
            padding: 18,
            boxShadow: "0 1px 4px rgba(0,0,0,.07)",
            marginBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <img src={starsIcon} alt="stars" style={{ width: 16, height: 16 }} />
            <span style={{ fontWeight: 800, fontSize: 14, color: THEME }}>AI Executive Summary</span>
          </div>
          <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: "0 0 14px" }}>
            Northeast cluster is outperforming targets by 12%. Negative sentiment in Branch 07 has reached a threshold of 4% - intervention recommended.
          </p>
          <button
            style={{
              width: "100%",
              padding: "10px 14px",
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: 9,
              color: THEME,
              fontWeight: 700,
              fontSize: 12,
              cursor: "pointer",
              letterSpacing: 0.5,
            }}
          >
            BUILD Q3 BRIEFING REPORT
          </button>
        </div>

        {/* Footer */}
        <div style={{ fontSize: 10, color: "#9ca3af", textAlign: "center", marginTop: 12 }}>
          ENGINE VERSION 4.2.0 • AGENT 09 ACTIVE
        </div>
      </aside>
        </div>
      </div>
    </div>
  );
}