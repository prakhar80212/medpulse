import Sidebar from "../components/Sidebar";
import TopAppBar from "../components/TopAppBar";
import regionalHeatmapIcon from "../assets/regionalheatmapIcon.png";
import excellentIcon from "../assets/excellentIcon.png";
import standardIcon from "../assets/standardIcon.png";
import criticalIcon from "../assets/criticalIcon.png";
import riseupIcon from "../assets/riseup.png";
import stagnantarrowIcon from "../assets/stagnantarrowIcon.png";
import searchIcon from "../assets/searchIcon.png";
import exportIcon from "../assets/exportIcon.png";
import sarahchenIcon from "../assets/sarahchenIcon.png";
import docimgIcon from "../assets/docimg.png";
import elenarodriguesIcon from "../assets/elenarodriguesIcon.png";

const BLUE = "#00478D";
const GREEN = "#005237";
const RED = "#BA1A1A";
const TEXT_DARK = "#191C1E";
const TEXT_MID = "#424752";
const TEXT_MUTED = "#94A3B8";
const BG = "#F7F9FB";
const CARD_BG = "#FFFFFF";
const BORDER = "rgba(194,198,212,0.1)";

/* ── tiny helpers ── */
const Card = ({ style, children }) => (
  <div style={{ background: CARD_BG, borderRadius: 12, boxShadow: "0 1px 2px rgba(0,0,0,0.05)", ...style }}>
    {children}
  </div>
);

const CardTitle = ({ children }) => (
  <div style={{ fontFamily: "Manrope,sans-serif", fontWeight: 700, fontSize: 18, lineHeight: "28px", color: TEXT_DARK }}>
    {children}
  </div>
);

const CardSub = ({ children }) => (
  <div style={{ fontFamily: "Inter,sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: TEXT_MID }}>
    {children}
  </div>
);

const Tag = ({ label, bg, color }) => (
  <span style={{ padding: "2px 8px", background: bg, borderRadius: 9999, fontSize: 10, fontWeight: 700, color, fontFamily: "Inter,sans-serif", whiteSpace: "nowrap" }}>
    {label}
  </span>
);

const ProgressBar = ({ pct, color }) => (
  <div style={{ width: "100%", height: 12, background: "#ECEEF0", borderRadius: 9999, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pct}%`, background: color, borderRadius: 9999 }} />
  </div>
);

/* ── Trend Chart (SVG) ── */
function TrendChart() {
  const w = 584, h = 192;
  const current = [
    [0, 140], [97, 120], [194, 100], [292, 78], [389, 64], [584, 44]
  ];
  const previous = [
    [0, 150], [97, 134], [194, 120], [292, 110], [389, 96], [584, 90]
  ];
  const toPath = (arr) => arr.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const currentArea = toPath(current) + ` L${w},${h} L0,${h} Z`;

  return (
    <div style={{ position: "relative", width: "100%", minHeight: h + 32, height: h + 32 }}>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="none" style={{ display: "block" }}>
        {/* grid lines */}
        {[0, 64, 128, 192].map((y) => (
          <line key={y} x1={0} y1={y} x2={w} y2={y} stroke="rgba(194,198,212,0.15)" strokeWidth={1} />
        ))}
        {/* current quarter area fill */}
        <path d={currentArea} fill="url(#areaGrad)" />
        {/* previous quarter line */}
        <path d={toPath(previous)} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 6" fill="none" strokeLinejoin="round" />
        {/* current quarter line */}
        <path d={toPath(current)} stroke={BLUE} strokeWidth={3} fill="none" strokeLinejoin="round" />
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BLUE} stopOpacity={0.18} />
            <stop offset="100%" stopColor={BLUE} stopOpacity={0} />
          </linearGradient>
        </defs>
      </svg>
      {/* x-axis labels */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0 0", marginTop: 10 }}>
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
          <span key={m} style={{ fontSize: 11, fontWeight: 700, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>{m}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Heatmap dots ── */
const HEATMAP_PINS = [
  { icon: excellentIcon, label: "Excellent", top: "25%", left: "33%" },
  { icon: standardIcon,  label: "Standard",  top: "50%", left: "67%" },
  { icon: criticalIcon,  label: "Critical",  top: "64%", left: "50%" },
];

function RegionalHeatmap() {
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", background: "#F2F4F6", borderRadius: 8, overflow: "hidden" }}>
      <img src={regionalHeatmapIcon} alt="Regional Heatmap" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8, opacity: 0.9 }} />

      {/* pins */}
      {HEATMAP_PINS.map(({ icon, label, top, left }) => (
        <div key={label} style={{ position: "absolute", top, left, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <img src={icon} alt={label} style={{ width: 36, height: 36, objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: TEXT_DARK, fontFamily: "Inter,sans-serif", background: "rgba(255,255,255,0.85)", padding: "2px 6px", borderRadius: 4, whiteSpace: "nowrap", backdropFilter: "blur(4px)" }}>{label}</span>
        </div>
      ))}

      {/* legend */}
      <div style={{ position: "absolute", right: 16, bottom: 16, background: "rgba(255,255,255,0.85)", border: "1px solid rgba(194,198,212,0.3)", borderRadius: 8, padding: "8px 12px", backdropFilter: "blur(8px)" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {[{ icon: excellentIcon, label: "Excellent" }, { icon: standardIcon, label: "Standard" }, { icon: criticalIcon, label: "Critical" }].map(({ icon, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <img src={icon} alt={label} style={{ width: 16, height: 16, objectFit: "contain" }} />
              <span style={{ fontSize: 10, fontFamily: "Inter,sans-serif", color: TEXT_DARK, fontWeight: 600 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Doctor table row ── */
const doctors = [
  { name: "Dr. Sarah Chen", avatar: sarahchenIcon, specialty: "Cardiology", branch: "Midtown Surgery", rating: "4.9", reviews: "1,204", sentiment: ["Patient Empathy", "Clarity"], trend: "up", alert: null },
  { name: "Dr. James Miller", avatar: docimgIcon, specialty: "Neurology", branch: "Eastside Medical", rating: "4.7", reviews: "987", sentiment: ["Expertise"], trend: "neutral", alert: "Needs Attn." },
  { name: "Dr. Elena Rodriguez", avatar: elenarodriguesIcon, specialty: "Pediatrics", branch: "Greenwood Wellness", rating: "4.8", reviews: "1,102", sentiment: ["Gentle Care", "Responsiveness"], trend: "up", alert: null },
];

function DoctorRow({ doc, last }) {
  return (
    <div style={{ display: "flex", flexDirection: "row", alignItems: "center", padding: "0 24px", height: 72, borderTop: last ? "none" : "1px solid rgba(194,198,212,0.08)" }}>
      {/* Doctor */}
      <div style={{ flex: 2.2, minWidth: 0, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 9999, overflow: "hidden", flexShrink: 0 }}>
          <img src={doc.avatar} alt={doc.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, fontFamily: "Inter,sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.name}</div>
          <div style={{ fontSize: 11, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>{doc.specialty}</div>
        </div>
      </div>
      {/* Branch */}
      <div style={{ flex: 1.6, minWidth: 0, fontSize: 12, fontWeight: 500, color: TEXT_MID, fontFamily: "Inter,sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.branch}</div>
      {/* Rating */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, fontFamily: "Inter,sans-serif" }}>{doc.rating}</span>
        <svg width={12} height={11} viewBox="0 0 24 24" fill="#EAB308"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      </div>
      {/* Reviews */}
      <div style={{ flex: 1, minWidth: 0, fontSize: 14, fontWeight: 500, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>{doc.reviews}</div>
      {/* Sentiment */}
      <div style={{ flex: 2, minWidth: 0, display: "flex", flexWrap: "wrap", gap: 4 }}>
        {doc.sentiment.map(s => <Tag key={s} label={s} bg="#6FFBBE" color="#002113" />)}
        {doc.alert && <Tag label={doc.alert} bg="#FFDAD6" color="#93000A" />}
      </div>
      {/* Alert */}
      <div style={{ flex: 1.5, minWidth: 0 }}>
        {doc.alert
          ? <Tag label="Wait Times" bg="#FFDAD6" color="#93000A" />
          : <span style={{ fontSize: 12, color: "rgba(66,71,82,0.5)", fontFamily: "Inter,sans-serif" }}>—</span>}
      </div>
      {/* Trend */}
      <div style={{ flex: 0.8, minWidth: 0 }}>
        {doc.trend === "up"
          ? <img src={riseupIcon} alt="Trending up" style={{ width: 20, height: 12, objectFit: "contain" }} />
          : <img src={stagnantarrowIcon} alt="Neutral" style={{ width: 20, height: 12, objectFit: "contain" }} />}
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function ReputationScorecard() {
  return (
    <div style={{ display: "flex", flexDirection: "row", minHeight: "100vh", background: BG, width: "100%", overflow: "hidden" }}>
      <Sidebar />

      <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0, overflow: "hidden" }}>
        <TopAppBar />

        {/* Page Header */}
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "24px 32px", background: "#FFFFFF", borderBottom: "1px solid #F1F5F9" }}>
          {/* Left: title + date filter */}
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ fontFamily: "Manrope,sans-serif", fontWeight: 800, fontSize: 28, lineHeight: "36px", color: "#191C1E", letterSpacing: -0.7 }}>
              Reputation Scorecard
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", background: "#F2F4F6", border: "1px solid rgba(194,198,212,0.2)", borderRadius: 9999, height: 38, boxSizing: "border-box" }}>
              <svg width={11} height={12} viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth={2}><rect x={3} y={4} width={18} height={18} rx={2}/><line x1={16} y1={2} x2={16} y2={6}/><line x1={8} y1={2} x2={8} y2={6}/><line x1={3} y1={10} x2={21} y2={10}/></svg>
              <span style={{ fontSize: 14, fontWeight: 500, color: "#475569", fontFamily: "Inter,sans-serif" }}>Q2 2025 · Apr – Jun</span>
              <svg width={7} height={5} viewBox="0 0 10 6" fill="#94A3B8"><path d="M1 1l4 4 4-4"/></svg>
            </div>
          </div>
          {/* Right: export button */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 24px", background: "#379B91", border: "none", borderRadius: 9999, cursor: "pointer", boxShadow: "0 2px 4px rgba(55,155,145,0.2)" }}>
              <img src={exportIcon} alt="Export" style={{ width: 12, height: 12, objectFit: "contain" }} />
              <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "Inter,sans-serif" }}>Export PDF Reports</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: 32, display: "flex", flexDirection: "column", gap: 32, minWidth: 0, overflow: "hidden" }}>

          {/* ── Row 1: Hero Stats Bento ── */}
          <div style={{ display: "flex", gap: 24, alignItems: "stretch", minWidth: 0 }}>

            {/* Main Org Score Card */}
            <Card style={{ flex: "0 0 28%", minWidth: 0, padding: 24, borderLeft: `4px solid ${BLUE}`, position: "relative", overflow: "hidden", minHeight: 280 }}>
              {/* watermark */}
              <svg style={{ position: "absolute", width: 106.67, height: 133.33, right: -21.31, bottom: -34.67, opacity: 0.05, zIndex: 0, flexShrink: 0 }} viewBox="0 0 107 133" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M53.5 2L6 20.5V62C6 90.5 26.5 117 53.5 131C80.5 117 101 90.5 101 62V20.5L53.5 2Z" fill="#191C1E" stroke="#191C1E" strokeWidth="3"/>
                <rect x="47" y="44" width="13" height="36" rx="2" fill="white"/>
                <rect x="35" y="56" width="37" height="13" rx="2" fill="white"/>
              </svg>

              <div style={{ display: "flex", flexDirection: "column", gap: 4, position: "relative", zIndex: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>Organization Reputation Score</span>

                {/* big score */}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginTop: 4 }}>
                  <span style={{ fontSize: 48, fontWeight: 800, lineHeight: "48px", color: "#379B91", fontFamily: "Inter,sans-serif" }}>4.7</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: GREEN, fontFamily: "Inter,sans-serif" }}>↑0.4%</span>
                  </div>
                </div>

                <span style={{ fontSize: 12, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>Based on 12,402 reviews this quarter</span>

                {/* progress */}
                <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 14, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>Sentiment Health</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: GREEN, fontFamily: "Inter,sans-serif" }}>94% Positive</span>
                  </div>
                  <ProgressBar pct={94} color={GREEN} />
                </div>
              </div>
            </Card>

            {/* Trend Chart */}
            <Card style={{ flex: 1, minWidth: 0, padding: 24, display: "flex", flexDirection: "column", gap: 24, overflow: "hidden" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <CardTitle>Reputation Score Trend</CardTitle>
                  <CardSub>Comparative performance vs. previous quarter</CardSub>
                </div>
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  {[{ color: BLUE, label: "Current Qtr" }, { color: "#CBD5E1", label: "Previous Qtr" }].map(({ color, label }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 12, height: 12, background: color, borderRadius: 9999 }} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: TEXT_DARK, fontFamily: "Inter,sans-serif" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <TrendChart />
            </Card>
          </div>

          {/* ── Row 2: Heatmap + Quartiles ── */}
          <div style={{ display: "flex", gap: 24, alignItems: "stretch", minWidth: 0 }}>

            {/* Regional Heatmap */}
            <Card style={{ flex: "1 1 0", minWidth: 0, padding: 24, display: "flex", flexDirection: "column", gap: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                  <CardTitle>Branch-wise Heatmap</CardTitle>
                  <CardSub>Geographic distribution of clinic ratings</CardSub>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: "#F2F4F6", border: "1px solid rgba(194,198,212,0.1)", borderRadius: 8 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: TEXT_MID, fontFamily: "Inter,sans-serif", letterSpacing: 0.5, textTransform: "uppercase" }}>Clustering</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: BLUE, fontFamily: "Inter,sans-serif" }}>City-Level</span>
                </div>
              </div>
              <RegionalHeatmap />
            </Card>

            {/* Performance Quartiles */}
            <Card style={{ flex: "1 1 0", minWidth: 0, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <CardTitle>Performance Quartiles</CardTitle>
                <div style={{ marginBottom: 32, marginTop: 4 }}>
                  <CardSub>Branch segmentation by performance bracket</CardSub>
                </div>

                {/* quartile bars */}
                {[
                  { label: "Excellent (>4.5★)", count: "42 branches", pct: 65, color: GREEN },
                  { label: "Standard (3.8 - 4.5★)", count: "18 branches", pct: 28, color: BLUE },
                  { label: "Needs Improvement (<3.8★)", count: "5 branches", pct: 7, color: RED },
                ].map(({ label, count, pct, color }) => (
                  <div key={label} style={{ marginBottom: 32 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 8, height: 32, background: color, borderRadius: 9999 }} />
                        <span style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, fontFamily: "Inter,sans-serif" }}>{label}</span>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 700, color: TEXT_DARK, fontFamily: "Inter,sans-serif" }}>{count}</span>
                    </div>
                    <ProgressBar pct={pct} color={color} />
                  </div>
                ))}
              </div>

              {/* spotlight cards */}
              <div style={{ borderTop: "1px solid rgba(194,198,212,0.1)", paddingTop: 24, display: "flex", gap: 8 }}>
                <div style={{ flex: 1, background: "#F2F4F6", borderRadius: 12, padding: "16px 16px 36px" }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: TEXT_MID, textTransform: "uppercase", fontFamily: "Inter,sans-serif", marginBottom: 4 }}>Top Performing</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: BLUE, fontFamily: "Inter,sans-serif" }}>Midtown Surgery</div>
                </div>
                <div style={{ flex: 1, background: "#F2F4F6", borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: TEXT_MID, textTransform: "uppercase", fontFamily: "Inter,sans-serif", marginBottom: 4 }}>Fastest Growth</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: GREEN, fontFamily: "Inter,sans-serif" }}>Greenwood Wellness</div>
                </div>
              </div>
            </Card>
          </div>

          {/* ── Row 3: Doctor-wise Analysis Table ── */}
          <Card style={{ width: "100%", boxSizing: "border-box", border: `1px solid ${BORDER}` }}>
            {/* table header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 24, borderBottom: `1px solid ${BORDER}` }}>
              <div>
                <CardTitle>Doctor-wise Performance Analysis</CardTitle>
                <CardSub>Individual reputation metrics and AI-driven clinical insights</CardSub>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[{ icon: "▼", label: "Filter", isText: true }, { icon: searchIcon, label: "Search", isText: false }].map(({ icon, label, isText }) => (
                  <button key={label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", border: "1px solid rgba(194,198,212,0.3)", borderRadius: 8, background: "transparent", cursor: "pointer", fontSize: 12, fontWeight: 700, color: "#475569", fontFamily: "Inter,sans-serif" }}>
                    {isText ? <span style={{ fontSize: 10 }}>{icon}</span> : <img src={icon} alt={label} style={{ width: 14, height: 14, objectFit: "contain" }} />}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* col headers */}
            <div style={{ display: "flex", flexDirection: "row", background: "#F2F4F6", padding: "0 24px", height: 56, alignItems: "center" }}>
              {[
                { label: "Doctor", flex: 2.2 },
                { label: "Branch", flex: 1.6 },
                { label: "Rating", flex: 1 },
                { label: "Reviews", flex: 1 },
                { label: "Top Praised (AI)", flex: 2 },
                { label: "Problem Areas (AI)", flex: 1.5 },
                { label: "Trend", flex: 0.8 },
              ].map(({ label, flex }) => (
                <div key={label} style={{ flex, minWidth: 0, fontSize: 10, fontWeight: 700, color: TEXT_MID, fontFamily: "Inter,sans-serif", letterSpacing: 0.5, textTransform: "uppercase" }}>
                  {label}
                </div>
              ))}
            </div>

            {/* rows */}
            {doctors.map((doc, i) => <DoctorRow key={doc.name} doc={doc} last={i === doctors.length - 1} />)}

            {/* pagination footer */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", borderTop: `1px solid ${BORDER}`, background: "rgba(242,244,246,0.5)" }}>
              <span style={{ fontSize: 12, color: TEXT_MID, fontFamily: "Inter,sans-serif" }}>Showing 1-12 of 124 practitioners</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {["‹", "1", "›"].map((v, i) => (
                  <button key={i} style={{ width: 28, height: 28, border: "1px solid rgba(194,198,212,0.3)", borderRadius: 4, background: v === "1" ? BLUE : "transparent", color: v === "1" ? "#fff" : TEXT_MID, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "Inter,sans-serif" }}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
