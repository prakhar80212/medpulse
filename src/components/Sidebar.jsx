import { useNavigate, useLocation } from 'react-router-dom';
import logo from "../assets/logo.png";
import dashboardIcon from "../assets/dashboard.png";
import reviewIcon from "../assets/review.png";
import analyticIcon from "../assets/analytic.png";
import automationIcon from "../assets/automation.png";
import settingsIcon from "../assets/settings.png";
import starIcon from "../assets/starIcon.png";

const THEME = "#379B91";
const THEME_LIGHT = "#e8f5f4";

const navItems = [
  { icon: dashboardIcon, label: "Dashboard", path: "/", isImg: true },
  { icon: reviewIcon, label: "Review Hub", path: "/review-hub", isImg: true },
  { icon: analyticIcon, label: "Analytics", path: "/analytics", isImg: true },
  { icon: starIcon, label: "Reputation Scorecard", path: "/reputation-scorecard", isImg: true },
  { icon: automationIcon, label: "Automation Logs", path: "/automation", isImg: true },
  { icon: settingsIcon, label: "Settings", path: "/settings", isImg: true },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <aside
      style={{
        width: 220,
        minWidth: 220,
        maxWidth: 220,
        background: "#fff",
        borderRight: "1px solid #f0f0f0",
        display: "flex",
        flexDirection: "column",
        padding: "24px 12px",
        flexShrink: 0,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px 28px" }}>
        <img src={logo} alt="Clinical Curator" style={{ width: 36, height: 36, flexShrink: 0 }} />
        <div>
          <div style={{ fontWeight: 800, fontSize: 13, color: "#111827", lineHeight: 1.2 }}>Clinical Curator</div>
          <div style={{ fontWeight: 600, fontSize: 10, color: "#9ca3af", letterSpacing: 0.5, textTransform: "uppercase" }}>Enterprise Health</div>
        </div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
        {navItems.map((n) => {
          const active = pathname === n.path || pathname.startsWith(`${n.path}/`);
          return (
            <button
              key={n.label}
              onClick={() => navigate(n.path)}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                padding: "10px 16px",
                borderRadius: 12,
                border: "none",
                cursor: "pointer",
                width: "100%",
                boxSizing: "border-box",
                background: active ? THEME_LIGHT : "transparent",
                color: active ? THEME : "#6b7280",
                fontWeight: active ? 700 : 500,
                fontSize: 14,
                textAlign: "left",
                transition: "background .15s, color .15s",
                flexShrink: 0,
                alignSelf: "stretch",
              }}
            >
              <span style={{ color: active ? THEME : "#9ca3af", fontSize: 18, display: "flex", alignItems: "center" }}>
                {n.isImg ? <img src={n.icon} alt={n.label} style={{ width: 18, height: 18, objectFit: "contain" }} /> : n.icon}
              </span>
              {n.label}
            </button>
          );
        })}
      </nav>

      <div style={{ fontSize: 10, color: "#9ca3af", padding: "0 8px", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
          SYSTEM LIVE • 122MS
        </div>
        <button
          style={{
            padding: "10px 14px",
            background: THEME,
            color: "#fff",
            border: "none",
            borderRadius: 10,
            fontWeight: 700,
            fontSize: 13,
            cursor: "pointer",
            marginTop: 8,
          }}
        >
          + New Response
        </button>
      </div>
    </aside>
  );
}
