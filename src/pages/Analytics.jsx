import Sidebar from "../components/Sidebar";
import TopAppBar from "../components/TopAppBar";
import cloudIcon from "../assets/cloud.png";
import calendarIcon from "../assets/calendar.png";
import starsIcon from "../assets/stars.png";
import riseupIcon from "../assets/riseup.png";
import patientImg from "../assets/patientimg.png";
import branchImg from "../assets/branch.png";

// ── Most Active Clusters Chart ───────────────────────────────────────────────
// top% = empty space above bar; fill = 100 - top
const BAR_DATA = [
  { label: "STAFF",    top: 15 },
  { label: "MED",    top: 40 },
  { label: "PRICING",   top: 55 },
  { label: "BOOKING", top: 8  },
  { label: "CLEAN",   top: 70 },
  { label: "TECH",     top: 30 },
];

function MostActiveClusters() {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 12,
        padding: 32,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 16,
        height: 347,
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, lineHeight: "28px", color: "#191C1E" }}>
          Active Discussion Hubs
        </span>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#00478D", marginTop: 1.5 }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: "#424752", textTransform: "uppercase", lineHeight: "15px" }}>
            Review Volume
          </span>
        </div>
      </div>

      {/* Bars */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 16,
          width: "100%",
          flex: 1,
          paddingTop: 16,
        }}
      >
        {BAR_DATA.map((b) => (
          <div
            key={b.label}
            style={{
              flex: 1,
              alignSelf: "stretch",
              position: "relative",
              background: "#F2F4F6",
              borderRadius: "8px 8px 0 0",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${b.top}%`,
                bottom: 0,
                background: "rgba(0,71,141,0.2)",
                borderRadius: "8px 8px 0 0",
              }}
            />
          </div>
        ))}
      </div>

      {/* Labels */}
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
        {BAR_DATA.map((b) => (
          <div
            key={b.label}
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: 10,
              fontWeight: 700,
              color: "#424752",
              letterSpacing: -0.5,
              textTransform: "uppercase",
              lineHeight: "15px",
            }}
          >
            {b.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Progress Bar ──────────────────────────────────────────────────────────────
function ProgressBar({ fill, color }) {
  return (
    <div style={{ width: "100%", height: 8, background: "#ECEEF0", borderRadius: 9999, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, right: `${100 - fill}%`, background: color, borderRadius: 9999 }} />
    </div>
  );
}

// ── Cluster Performance Card ──────────────────────────────────────────────────
function ClusterPerformance() {
  const clusters = [
    { name: "Patient Care", stat: "88% Positive", statColor: "#005237", fill: 88, color: "#005237" },
    {
      name: "Wait Times", stat: "42% Negative", statColor: "#BA1A1A", fill: 42, color: "#BA1A1A",
      alert: { icon: "▲", text: "High complaint density detected" },
    },
    { name: "Facility/Ambiance", stat: "76% Neutral/Pos", statColor: "#00478D", fill: 76, color: "#00478D" },
    { name: "Billing/Admin", stat: "61% Mixed", statColor: "#515F74", fill: 61, color: "#515F74" },
  ];

  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "32px 32px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
      <h3 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, color: "#191C1E", margin: 0 }}>
        Cluster Performance
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {clusters.map((c) => (
          <div key={c.name} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#191C1E" }}>{c.name}</span>
              <span style={{ fontWeight: 700, fontSize: 12, color: c.statColor }}>{c.stat}</span>
            </div>
            {c.alert && (
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 10, color: "#BA1A1A" }}>▲</span>
                <span style={{ fontSize: 10, fontWeight: 500, color: "#BA1A1A" }}>{c.alert.text}</span>
              </div>
            )}
            <ProgressBar fill={c.fill} color={c.color} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Issue Cloud Card ──────────────────────────────────────────────────────────
function IssueCloud() {
  return (
    <div style={{ background: "#0F172A", borderRadius: 12, padding: "31.5px 32px 37px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, boxSizing: "border-box", overflow: "hidden" }}>

      {/* Heading */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }}>
        <img src={cloudIcon} alt="cloud" style={{ width: 22, height: 16, flexShrink: 0 }} />
        <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, lineHeight: "28px", color: "#F1F5F9" }}>Semantic Keyword Cloud</span>
      </div>

      {/* Cloud — flex wrap */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, width: "100%" }}>
        <div style={{ boxSizing: "border-box", padding: "8px 20px", background: "#1E293B", border: "1px solid #334155", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 18, lineHeight: "28px", color: "#FFFFFF" }}>Compassionate Care</span>
        </div>
        <div style={{ boxSizing: "border-box", padding: "6px 12px", background: "#1E293B", border: "1px solid #334155", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#FFFFFF" }}>Appointment Sync</span>
        </div>
        <div style={{ padding: "12px 24px", background: "#00478D", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 24, lineHeight: "32px", color: "#FFFFFF" }}>Dr Reynolds</span>
        </div>
        <div style={{ boxSizing: "border-box", padding: "8px 16px", background: "#1E293B", border: "1px solid #334155", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 16, lineHeight: "24px", color: "#FFFFFF" }}>Wait times</span>
        </div>
        <div style={{ boxSizing: "border-box", padding: "6px 12px", background: "rgba(186,26,26,0.2)", border: "1px solid rgba(186,26,26,0.3)", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", color: "#FFDAD6" }}>Billing Error</span>
        </div>
        <div style={{ boxSizing: "border-box", padding: "8px 20px", background: "#1E293B", border: "1px solid #334155", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 18, lineHeight: "28px", color: "#FFFFFF" }}>Modern Equipment</span>
        </div>
        <div style={{ boxSizing: "border-box", padding: "8px 16px", background: "#1E293B", border: "1px solid #334155", borderRadius: 9999 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 16, lineHeight: "24px", color: "#FFFFFF" }}>Clean Facility</span>
        </div>
      </div>
    </div>
  );
}

// ── AI Summary Card ───────────────────────────────────────────────────────────
function AISummary() {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: 32, display: "flex", flexDirection: "column", gap: 32, position: "relative" }}>
      {/* Blue left border accent */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: "#00478D", borderRadius: "12px 0 0 12px" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 9999, background: "rgba(0,71,141,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={starsIcon} alt="stars" style={{ width: 22, height: 22 }} />
          </div>
          <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, color: "#191C1E" }}>Executive Intelligence Summary</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 500, color: "#424752" }}>Updated 4m ago</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Highlighted summary block */}
        <div style={{ background: "#F2F4F6", borderLeft: "4px solid #00478D", borderRadius: 12, padding: 24 }}>
          <p style={{ fontSize: 18, fontWeight: 700, color: "#00478D", margin: "0 0 4px" }}>
            Overall patient satisfaction is{" "}
            <span style={{ background: "#FFDAD6", borderRadius: 4, color: "#93000A", fontWeight: 400 }}>trending down</span>{" "}
            <span style={{ color: "#93000A" }}>2.1%</span>
          </p>
          <p style={{ fontSize: 18, fontWeight: 400, color: "#191C1E", margin: "0 0 8px" }}>
            in the West Cluster this week, driven primarily by wait time complaints and staffing shortages in Branches 04 and 07.
          </p>
          <p style={{ fontSize: 18, fontWeight: 400, color: "#191C1E", margin: 0 }}>
            Northeast Cluster continues to outperform benchmarks with a 12.4% positive sentiment lead. Recommend immediate resource reallocation to West Cluster branches.
          </p>
        </div>

        {/* Two insight columns */}
        <div style={{ display: "flex", gap: 0 }}>
          <div style={{ flex: 1, display: "flex", gap: 16, padding: 16, borderRadius: 8 }}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", paddingTop: 4 }}>
              <img src={riseupIcon} alt="rise up" style={{ width: 20, height: 12 }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#191C1E" }}>Rising Positive Sentiment</span>
              <span style={{ fontSize: 12, color: "#424752", lineHeight: "16px" }}>
                "Nursing Staff Care" and "Cleanliness" are trending topics in positive reviews this week.
              </span>
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", gap: 16, padding: 16, borderRadius: 8, position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", paddingTop: 4 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: "#BA1A1A", lineHeight: 1 }}>!</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#191C1E" }}>Operational Bottleneck</span>
              <span style={{ fontSize: 12, color: "#424752", lineHeight: "16px" }}>
                Billing clarity is a recurring minor friction point in 8% of all feedback.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Branch Insights Card ──────────────────────────────────────────────────────
function BranchInsights() {
  const branches = [
    {
      icon: "🏥", iconBg: "#6FFBBE", iconColor: "#002113",
      name: "Westside Medical Center", sub: "Top Category: Patient Recovery",
      rating: "4.9 ★", reviews: "142 Reviews",
    },
    {
      icon: "🏥", iconBg: "#D5E3FC", iconColor: "#0D1C2E",
      name: "Downtown Health Hub", sub: "Alert: Long Wait Times(Avg 45m)",
      subColor: "#BA1A1A",
      rating: "3.2 ★", reviews: "88 Reviews",
    },
  ];

  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "32px 32px 32px", display: "flex", flexDirection: "column", gap: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, color: "#191C1E" }}>Branch Insights</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width={10} height={7} viewBox="0 0 10 7" fill="#424752"><path d="M0 0h10L5 7z" /></svg>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#424752" }}>Sorted by performance</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {branches.map((b) => (
          <div key={b.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F2F4F6", borderRadius: 12, padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, background: b.iconBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={branchImg} alt="branch" style={{ width: 28, height: 28, objectFit: "contain" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "#191C1E" }}>{b.name}</div>
                <div style={{ fontSize: 12, color: b.subColor || "#424752" }}>{b.sub}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              {b.rating ? (
                <>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#005237" }}>{b.rating}</div>
                  <div style={{ fontSize: 12, color: "#424752" }}>{b.reviews}</div>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" }}>
                    <span style={{ fontWeight: 700, fontSize: 16, color: b.scoreColor }}>{b.score}</span>
                    <span style={{ fontSize: 11, color: b.scoreColor }}>{b.trend}</span>
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#424752", letterSpacing: 1, textTransform: "uppercase" }}>{b.label}</div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Top Doctors Card ──────────────────────────────────────────────────────────
function TopDoctors() {
  const doctors = [
    { initials: "AG", name: "Dr. James Reynolds", badge: "Top Clinician", badgeBg: "rgba(78,222,163,0.2)", badgeColor: "#005237", fill: 94, quote: '"He explained everything so clearly and took his time."' },
    { initials: "ES", name: "Dr. Linda Akiama", badge: "Efficient Care", badgeBg: "rgba(214,227,255,0.3)", badgeColor: "#00478D", fill: 78, quote: '"Extremely thorough and professional."' },
    { initials: "ML", name: "Dr. Marcus Kovac", badge: "Experienced", badgeBg: "rgba(213,227,252,0.4)", badgeColor: "#515F74", fill: 62, quote: '"Always reliable and kind."' },
  ];

  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: 32, display: "flex", flexDirection: "column", gap: 32 }}>
      <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, color: "#191C1E" }}>Patient Top Mentions</span>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {doctors.map((d) => (
          <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={patientImg} alt={d.name} style={{ width: 48, height: 48, borderRadius: 9999, border: "2px solid #D6E3FF", objectFit: "cover", flexShrink: 0 }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#191C1E" }}>{d.name}</span>
                <span style={{ background: d.badgeBg, color: d.badgeColor, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 9999 }}>{d.badge}</span>
              </div>
              <div style={{ width: "100%", height: 6, background: "#ECEEF0", borderRadius: 9999, position: "relative" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${d.fill}%`, background: "#00478D", borderRadius: 9999 }} />
              </div>
              <span style={{ fontSize: 10, fontStyle: "italic", color: "#424752" }}>{d.quote}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Analytics Page ───────────────────────────────────────────────────────
export default function Analytics() {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#F7F9FB", fontFamily: "Inter, sans-serif", overflow: "hidden" }}>
      <Sidebar />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
        <TopAppBar />
        <main style={{ flex: 1, overflowY: "auto", padding: "32px 32px 40px" }}>

          {/* Editorial Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 616 }}>
              <div style={{ display: "inline-flex", alignItems: "center", padding: "4px 12px", background: "rgba(0,71,141,0.1)", borderRadius: 9999, width: "fit-content", whiteSpace: "nowrap" }}>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#00478D", lineHeight: "15px" }}>Intelligence Insights</span>
              </div>
              <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 36, lineHeight: "45px", letterSpacing: -0.9, color: "#191C1E", margin: 0 }}>
                Advanced Performance &amp;<br />Patient Sentiment
              </h1>
              <p style={{ fontSize: 18, lineHeight: "29px", color: "#424752", margin: 0 }}>
                Aggregated clinical data from 12 branches analyzed through AI semantic clustering.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button style={{ display: "inline-flex", alignItems: "center", gap: 18, padding: "10px 20px", background: "#E6E8EA", borderRadius: 12, border: "none", cursor: "pointer", color: "#191C1E", width: "fit-content", whiteSpace: "nowrap", height: 68, boxSizing: "border-box" }}>
                <img src={calendarIcon} alt="calendar" style={{ width: 18, height: 20 }} />
                <span style={{ fontWeight: 600, fontSize: 16, lineHeight: "24px", textAlign: "center" }}>Last 30 <br></br>Days</span>
              </button>
              <button style={{ display: "inline-flex", alignItems: "center", gap: 18, padding: "10px 20px", background: "#379B91", borderRadius: 12, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 16, color: "#fff" }}>
                <svg width={18} height={20} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                Export<br/>Report
              </button>
            </div>
          </div>

          {/* Bento Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 304px", gridTemplateRows: "auto auto auto", gap: 24 }}>

            {/* Row 1 */}
            <AISummary />
            <ClusterPerformance />

            {/* Row 2 */}
            <MostActiveClusters />
            <IssueCloud />

            {/* Row 3 */}
            <BranchInsights />
            <TopDoctors />
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 40, paddingTop: 32, borderTop: "1px solid rgba(194,198,212,0.3)" }}>
            <span style={{ fontSize: 14, color: "#424752" }}>Analytics data refreshes every 5 minutes. Last updated: 4 minutes ago.</span>
            <div style={{ display: "flex", gap: 24 }}>
              {["Download Full Report", "Data Methodology", "Support"].map((l) => (
                <a key={l} href="#" style={{ fontSize: 14, color: "#424752", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
