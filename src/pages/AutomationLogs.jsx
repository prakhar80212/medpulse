import Sidebar from "../components/Sidebar";
import TopAppBar from "../components/TopAppBar";
import syncIcon from "../assets/syncicon.png";
import slumpIcon from "../assets/slumpicon.png";
import apihealthIcon from "../assets/apihealthicon.png";
import successIcon from "../assets/successicon.png";
import tokenusageIcon from "../assets/tokenusageicon.png";
import fetchIcon from "../assets/fetch_syncIcon.png";
import aiReplyIcon from "../assets/aireplyIcon.png";
import syncFailedIcon from "../assets/syncfailedIcon.png";
import retryIcon from "../assets/retryIcon.png";
import gmbIcon from "../assets/gmbIcon.png";
import nextrunIcon from "../assets/nextrunIcon.png";
import filterIcon from "../assets/filterIcon.png";
import dbIcon from "../assets/dbIcon.png";
import googlesheetsIcon from "../assets/googlesheetsIcon.png";

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, subIcon, borderColor, valueColor, progress, icon }) {
  return (
    <div style={{
      boxSizing: "border-box",
      display: "flex", flexDirection: "column", alignItems: "flex-start",
      padding: 24, gap: 4,
      background: "#FFFFFF",
      borderLeft: `4px solid ${borderColor}`,
      boxShadow: "0px 1px 2px rgba(0,0,0,0.05)",
      borderRadius: 24,
      flex: 1, minWidth: 0,
    }}>
      {/* Label row */}
      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", width: "100%", height: 16 }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, lineHeight: "16px", letterSpacing: 0.6, textTransform: "uppercase", color: "#424752" }}>{label}</span>
        <div style={{ width: 17, height: 15, flexShrink: 0 }}>
          {icon ? <img src={icon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : <div style={{ width: 17, height: 15, background: borderColor, borderRadius: 2 }} />}
        </div>
      </div>
      {/* Value */}
      <div style={{ padding: "4px 0 0", width: "100%" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 30, lineHeight: "36px", color: valueColor || "#191C1E" }}>{value}</span>
      </div>
      {/* Sub */}
      {progress != null ? (
        <div style={{ width: "100%", height: 6, background: "#ECEEF0", borderRadius: 9999, position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${progress}%`, background: "#379B91", borderRadius: 9999 }} />
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {subIcon && <img src={slumpIcon} alt="trend" style={{ width: 10, height: 6, objectFit: "contain" }} />}
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 10, lineHeight: "15px", color: "#005237" }}>{sub}</span>
        </div>
      )}
    </div>
  );
}

// ── Log Row ───────────────────────────────────────────────────────────────────
function LogRow({ type, iconBg, iconColor, title, desc, time, badgeText, badgeBg, badgeColor, hasRetry, icon }) {
  const borderColor = type === "error" ? "#BA1A1A" : "#005237";
  return (
    <div style={{
      boxSizing: "border-box",
      display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center",
      padding: 16,
      background: "#FFFFFF",
      borderLeft: `4px solid ${borderColor}`,
      borderRadius: 24,
      width: "100%",
    }}>
      {/* Left */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 40, height: 40, borderRadius: 9999, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {icon
            ? <img src={icon} alt="log icon" style={{ width: 16, height: 16, objectFit: "contain" }} />
            : <div style={{ width: 16, height: 16, background: iconColor, borderRadius: 2 }} />
          }
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", color: "#191C1E" }}>{title}</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#424752" }}>{desc}</span>
        </div>
      </div>
      {/* Right */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 12, lineHeight: "16px", color: "#424752", textAlign: "right" }}>{time}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-start", padding: "2px 8px", background: badgeBg, borderRadius: 9999 }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10, lineHeight: "15px", color: badgeColor, textAlign: "right" }}>{badgeText}</span>
          </div>
          {hasRetry && (
            <div style={{ width: 26.5, height: 28.25, background: "#BA1A1A", borderRadius: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={retryIcon} alt="retry" style={{ width: 10.5, height: 12.25, objectFit: "contain" }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Integration Card ──────────────────────────────────────────────────────────
function IntegrationCard({ name, statusDot, row1Label, row1Value, row2Label, row2Value, row2Color, iconBg, iconColor, imgIcon }) {
  return (
    <div style={{
      boxSizing: "border-box",
      display: "flex", flexDirection: "column", alignItems: "flex-start",
      padding: 20, gap: 4,
      background: "#FFFFFF",
      border: "1px solid #F8FAFC",
      boxShadow: "0px 1px 2px rgba(0,0,0,0.05)",
      borderRadius: 24,
      width: "100%",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 24, height: 24, background: iconBg, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {imgIcon
              ? <img src={imgIcon} alt="icon" style={{ width: 24, height: 24, objectFit: "contain", borderRadius: 4 }} />
              : <div style={{ width: 10.5, height: 10.5, background: iconColor, borderRadius: 1 }} />
            }
          </div>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", color: "#191C1E" }}>{name}</span>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: 9999, background: statusDot, flexShrink: 0 }} />
      </div>
      {/* Row 1 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingTop: 12, width: "100%" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#424752" }}>{row1Label}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 12, lineHeight: "16px", color: "#191C1E" }}>{row1Value}</span>
      </div>
      {/* Row 2 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#424752" }}>{row2Label}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: row2Color === "#005237" || row2Color === "#BA1A1A" ? 700 : 700, fontStyle: row2Color === "#BA1A1A" ? "italic" : "normal", fontSize: 12, lineHeight: "16px", color: row2Color || "#191C1E" }}>{row2Value}</span>
      </div>
    </div>
  );
}

// ── SLA Row ───────────────────────────────────────────────────────────────────
function SLARow({ label, value, fill, color }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#424752" }}>{label}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, lineHeight: "16px", color: "#191C1E" }}>{value}</span>
      </div>
      <div style={{ width: "100%", height: 4, background: "#E0E3E5", borderRadius: 9999, position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill}%`, background: color, borderRadius: 9999 }} />
      </div>
    </div>
  );
}

// ── Failed Automations Table ──────────────────────────────────────────────────
const FAILED_ROWS = [
  { id: "GSheets_Exporter_V2", trigger: "Oct 24, 14:22:10", reason: "AuthTokenExpired: 401 Unauthorized", retries: "3/5", actions: ["RE-AUTH", "LOGS"] },
  { id: "Sentiment_Analyzer_LLM", trigger: "Oct 24, 13:58:04", reason: "RateLimitExceeded: OpenAI API", retries: "1/5", actions: ["RETRY", "LOGS"] },
];

// Column flex proportions: Workflow, Timestamp, Error Message, Retries, Actions
const COLUMN_CONFIG = [
  { header: "Workflow", flex: 1.2, minWidth: 180 },
  { header: "Timestamp", flex: 1, minWidth: 140 },
  { header: "Error Message", flex: 2, minWidth: 280 },
  { header: "Retries", flex: 0.8, minWidth: 100 },
  { header: "Actions", flex: 1.2, minWidth: 140 },
];

function FailedTable() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", background: "#F2F4F6", borderRadius: "16px 16px 0 0", borderBottom: "2px solid #E0E3E5" }}>
        {COLUMN_CONFIG.map((col, i) => (
          <div 
            key={col.header} 
            style={{ 
              flex: col.flex,
              minWidth: col.minWidth,
              padding: "16px 24px",
              boxSizing: "border-box",
              borderRadius: i === 0 ? "16px 0 0 0" : i === COLUMN_CONFIG.length - 1 ? "0 16px 0 0" : 0,
              display: "flex",
              alignItems: "center",
              justifyContent: i === COLUMN_CONFIG.length - 1 ? "flex-end" : "flex-start",
            }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 11, lineHeight: "16px", letterSpacing: 0.8, textTransform: "uppercase", color: "#424752" }}>{col.header}</span>
          </div>
        ))}
      </div>

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
        {FAILED_ROWS.map((row, rowIdx) => (
          <div 
            key={row.id} 
            style={{ 
              display: "flex", 
              borderBottom: rowIdx === FAILED_ROWS.length - 1 ? "none" : "1px solid #F0F0F0",
              transition: "background-color 0.2s ease",
              backgroundColor: "#FFFFFF",
              ":hover": { backgroundColor: "#F9FAFB" }
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#F9FAFB"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#FFFFFF"}
          >
            {/* Workflow Column */}
            <div 
              style={{ 
                flex: COLUMN_CONFIG[0].flex,
                minWidth: COLUMN_CONFIG[0].minWidth,
                padding: "16px 24px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
              }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 15, lineHeight: "22px", color: "#379B91", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{row.id}</span>
            </div>

            {/* Timestamp Column */}
            <div 
              style={{ 
                flex: COLUMN_CONFIG[1].flex,
                minWidth: COLUMN_CONFIG[1].minWidth,
                padding: "16px 24px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
              }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#666D76" }}>{row.trigger}</span>
            </div>

            {/* Error Message Column */}
            <div 
              style={{ 
                flex: COLUMN_CONFIG[2].flex,
                minWidth: COLUMN_CONFIG[2].minWidth,
                padding: "16px 24px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
              }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#BA1A1A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{row.reason}</span>
            </div>

            {/* Retries Column */}
            <div 
              style={{ 
                flex: COLUMN_CONFIG[3].flex,
                minWidth: COLUMN_CONFIG[3].minWidth,
                padding: "16px 24px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
              <div style={{ background: "#FFDAD6", borderRadius: 9999, padding: "4px 12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, lineHeight: "18px", color: "#BA1A1A" }}>{row.retries}</span>
              </div>
            </div>

            {/* Actions Column */}
            <div 
              style={{ 
                flex: COLUMN_CONFIG[4].flex,
                minWidth: COLUMN_CONFIG[4].minWidth,
                padding: "16px 24px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: 12,
              }}>
              {row.actions.map((action) => (
                <button 
                  key={action}
                  style={{ 
                    background: "#E8F5F3", 
                    border: "1px solid #379B91", 
                    borderRadius: 8,
                    padding: "6px 14px",
                    cursor: "pointer", 
                    fontFamily: "Inter, sans-serif", 
                    fontWeight: 600, 
                    fontSize: 12, 
                    lineHeight: "16px", 
                    color: "#379B91",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#379B91";
                    e.currentTarget.style.color = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#E8F5F3";
                    e.currentTarget.style.color = "#379B91";
                  }}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function AutomationLogs() {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#F7F9FB", fontFamily: "Inter, sans-serif", overflow: "hidden" }}>
      <Sidebar />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
        <TopAppBar />
        <main style={{ flex: 1, overflowY: "auto", padding: 32, display: "flex", flexDirection: "column", gap: 32 }}>

          {/* ── Editorial Header ── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 616 }}>
              <div style={{ display: "inline-flex", alignItems: "center", padding: "4px 12px", background: "rgba(55,155,145,0.1)", borderRadius: 9999, width: "fit-content", whiteSpace: "nowrap" }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#379B91", lineHeight: "15px" }}>System Operations</span>
              </div>
              <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 36, lineHeight: "45px", letterSpacing: -0.9, color: "#191C1E", margin: 0 }}>
                Automation &amp;<br />System Logs
              </h1>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 18, lineHeight: "29px", color: "#424752", margin: 0 }}>
                Monitor real-time automation events, integration health, and SLA performance across all branches.
              </p>
            </div>
          </div>

          {/* ── Stat Cards ── */}
          <div style={{ display: "flex", gap: 16, width: "100%" }}>
            <StatCard label="AVG. SYNC TIME" value="1.4s" sub="12% vs last week" subIcon borderColor="#379B91" valueColor="#379B91" icon={syncIcon} />
            <StatCard label="API HEALTH" value="99.8%" sub="Uptime current cycle" borderColor="#005237" icon={apihealthIcon}/>
            <StatCard label="Success Rate" value="94.2%" sub="1,204 successful actions" borderColor="#005EB8" icon={successIcon} />
            <StatCard label="TOKEN USAGE" value="42%" borderColor="#727783" progress={42} icon={tokenusageIcon}/>
          </div>

          {/* ── Main Log + Sidebar ── */}
          <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>

            {/* Activity Feed */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "0 8px" }}>
                <div>
                  <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, lineHeight: "28px", color: "#191C1E" }}>Real-time Activity Feed</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#424752" }}>Live system trace across all automation pipelines</div>
                </div>
                <button style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  <img src={filterIcon} alt="filter" style={{ width: 10.5, height: 7, objectFit: "contain" }} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, lineHeight: "20px", color: "#379B91" }}>Filter Logs</span>
                </button>
              </div>

              {/* Log rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <LogRow type="success" iconBg="rgba(0,109,74,0.1)" iconColor="#005237" title="Fetched 42 new reviews" desc="GMB API Pipeline • Trace ID: logs_9921_ax" time="2 min ago" badgeText="SUCCESS" badgeBg="#6FFBBE" badgeColor="#005237" icon={fetchIcon} />
                <LogRow type="success" iconBg="rgba(55,155,145,0.1)" iconColor="#379B91" title="AI Reply Generated for Review ID #882" desc="Claude-3-Sonnet Model • Sentiment: Positive" time="8 min ago" badgeText="COMPLETED" badgeBg="#D6E3FF" badgeColor="#379B91" icon={aiReplyIcon} />
                <LogRow type="error" iconBg="rgba(255,218,214,0.2)" iconColor="#BA1A1A" title="Google Sheets Sync Failed" desc="Write permission denied on sheet 'Clinical_Reviews_v2'" time="12 min ago" badgeText="FAILED" badgeBg="#FFDAD6" badgeColor="#BA1A1A" hasRetry icon={syncFailedIcon} />
                <LogRow type="success" iconBg="rgba(0,109,74,0.1)" iconColor="#005237" title="MongoDB Write Success" desc="Archived 12 expired review sessions" time="19 min ago" badgeText="SUCCESS" badgeBg="#6FFBBE" badgeColor="#005237" icon={dbIcon} />
              </div>

              {/* Load more */}
              <button style={{ width: "100%", height: 44, background: "#F2F4F6", borderRadius: 24, border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", color: "#424752" }}>
                LOAD PREVIOUS 50 LOGS
              </button>
            </div>

            {/* Right Sidebar */}
            <div style={{ width: 298.67, flexShrink: 0, display: "flex", flexDirection: "column", gap: 32 }}>

              {/* Integration Status */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", letterSpacing: 1.4, textTransform: "uppercase", color: "#424752", padding: "0 8px" }}>Integration Status</span>
                <IntegrationCard name="GMB Business API" statusDot="#005237" iconBg="#FFFFFF" iconColor="#ffffff" imgIcon={gmbIcon} row1Label="Last sync" row1Value="4 min ago" row2Label="Status" row2Value="Connected" row2Color="#005237" />
                <IntegrationCard name="HarshDB (MongoDB)" statusDot="#005237" iconBg="#eff5f8" iconColor="#FFFFFF" imgIcon={dbIcon} row1Label="Latency" row1Value="24ms" row2Label="Storage" row2Value="84% Capacity" row2Color="#191C1E" />
                <IntegrationCard name="Google Sheets" statusDot="#BA1A1A" iconBg="#FFFFFF" iconColor="#16A34A" imgIcon={googlesheetsIcon} row1Label="Last Sync Attempt" row1Value="38 min ago" row2Label="Auth Token" row2Value="Expired" row2Color="#BA1A1A" />
              </div>

              {/* Automation Schedule */}
              <div style={{ background: "#379B91", borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 16, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", width: 100, height: 100, right: -22, bottom: -22, background: "#FFFFFF", opacity: 0.1, borderRadius: 9999 }} />
                <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 12, lineHeight: "16px", letterSpacing: 1.2, textTransform: "uppercase", color: "#FFFFFF", opacity: 0.8, zIndex: 1 }}>Automation Schedule</span>
                <div style={{ zIndex: 2 }}>
                  <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 30, lineHeight: "36px", color: "#FFFFFF" }}>4h Cycle</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#FFFFFF", opacity: 0.8 }}>Full sync across 14 location groups</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(6px)", borderRadius: 16, padding: 12, display: "flex", alignItems: "center", gap: 12, zIndex: 3 }}>
                  <img src={nextrunIcon} alt="next run" style={{ width: 16.67, height: 18.33, objectFit: "contain", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10, lineHeight: "15px", textTransform: "uppercase", color: "#FFFFFF", opacity: 0.7, display: "flex", alignItems: "center", gap: 4 }}>
                      Next run
                    </div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", color: "#FFFFFF" }}>Today @ 16:00 (EST)</div>
                  </div>
                </div>
              </div>

              {/* SLA Tracking */}
              <div style={{ background: "#F2F4F6", borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 14, lineHeight: "20px", letterSpacing: 1.4, textTransform: "uppercase", color: "#191C1E" }}>SLA Tracking</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <SLARow label="Time-to-Reply" value="2.4h avg" fill={88} color="#005237" />
                  <SLARow label="System Latency" value="112ms" fill={95} color="#379B91" />
                  <SLARow label="AI Response Accuracy" value="99.1%" fill={99} color="#005237" />
                </div>
              </div>

            </div>
          </div>

          {/* ── Failed Automations ── */}
          <div style={{
            boxSizing: "border-box",
            display: "flex", flexDirection: "column", gap: 24,
            padding: 32,
            background: "#FFFFFF",
            border: "1px solid rgba(186,26,26,0.1)",
            boxShadow: "0px 1px 2px rgba(0,0,0,0.05)",
            borderRadius: 24,
          }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 20, lineHeight: "28px", color: "#191C1E" }}>Failed Automations (Retry Queue)</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#424752" }}>Critical errors requiring manual intervention</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ padding: "8px 16px", background: "#F2F4F6", borderRadius: 9999, border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, lineHeight: "16px", color: "#424752" }}>
                  DISMISS ALL
                </button>
                <button style={{ padding: "8px 16px", background: "#379B91", borderRadius: 9999, border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, lineHeight: "16px", color: "#FFFFFF", boxShadow: "0px 10px 15px -3px rgba(55,155,145,0.2), 0px 4px 6px -4px rgba(55,155,145,0.2)" }}>
                  Retry All Failed
                </button>
              </div>
            </div>
            <FailedTable />
          </div>

        </main>
      </div>
    </div>
  );
}
