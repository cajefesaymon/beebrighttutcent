import React, { useState } from "react";

export default function Dashboard() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="dash-wrap">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo">🐝</div>
          <div className="brand-mini">BeeBright</div>
        </div>

        <ul className="side-nav">
          {[
            ["dashboard", "Dashboard"],
            ["tutors", "Tutors"],
            ["students", "Students"],
            ["schedules", "Schedules"],
            ["payments", "Payments"],
            ["settings", "Settings"],
          ].map(([id, label]) => (
            <li
              key={id}
              className={active === id ? "active" : ""}
              onClick={() => setActive(id)}
            >
              <span className="side-ic">▣</span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main area */}
      <section className="dash-main">
        <div className="dash-topbar">
          {/* brand removed */}
          <div /> 
          <div className="dash-actions">
            <span className="bell">🔔</span>
            <div className="user-pill">
              <span className="avatar">👤</span>
              <div>
                <div className="user-name">John</div>
                <div className="user-role">Admin</div>
              </div>
            </div>
          </div>
        </div>

        <div className="dash-content container">
          <h1 className="dash-h1">Dashboard</h1>

          {/* Stat cards */}
          <div className="stats-grid">
            <StatCard label="Total Tutorials" value="50" />
            <StatCard label="Total Students" value="240" />
            <StatCard label="Total Tutors" value="16" />
          </div>

          {/* Charts row */}
          <div className="charts-grid">
            <div className="card">
              <div className="card-head">Customers</div>
              <SimpleLineChart />
            </div>

            <div className="card">
              <div className="card-head">Programs</div>
              <div className="pie-wrap">
                <SimplePieChart
                  values={[24, 18, 20, 16, 22]}
                  labels={[
                    "Toddlers Playgroup",
                    "Academic Tutorial",
                    "Reading Program",
                    "SPED Tutorial",
                    "Exam Prep",
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="card">
            <div className="card-head">Recent Transactions</div>
            <div className="empty-box" />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

/* ------- Minimal SVG charts (no libs) ------- */
function SimpleLineChart() {
  const data = [20, 28, 25, 40, 32, 60];
  const max = Math.max(...data);
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 300;
    const y = 120 - (d / max) * 100;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 320 140" className="line-svg" role="img" aria-label="Customers trend">
      <line x1="10" y1="120" x2="310" y2="120" className="axis" />
      <line x1="10" y1="20" x2="10" y2="120" className="axis" />
      <polyline points={`10,120 ${points} 310,120`} className="line" fill="none" />
      {["Week 1","Week 2","Week 3","Week 4","Week 5",""].map((t, i) => (
        <text key={i} x={10 + (i * 60)} y={135} className="tick">{t}</text>
      ))}
    </svg>
  );
}

function SimplePieChart({ values, labels }) {
  const total = values.reduce((a, b) => a + b, 0);
  let cumulative = 0;

  return (
    <div className="pie-flex">
      <svg viewBox="0 0 32 32" className="pie-svg" role="img" aria-label="Programs distribution">
        {values.map((v, i) => {
          const start = (cumulative / total) * 2 * Math.PI;
          const slice = (v / total) * 2 * Math.PI;
          cumulative += v;

          const x1 = 16 + 16 * Math.cos(start);
          const y1 = 16 + 16 * Math.sin(start);
          const x2 = 16 + 16 * Math.cos(start + slice);
          const y2 = 16 + 16 * Math.sin(start + slice);
          const large = slice > Math.PI ? 1 : 0;

          return (
            <path
              key={i}
              d={`M16,16 L${x1},${y1} A16,16 0 ${large} 1 ${x2},${y2} Z`}
              className={`pie-slice c${i}`}
            />
          );
        })}
      </svg>

      <ul className="legend">
        {labels.map((label, i) => (
          <li key={i}><span className={`dot c${i}`} /> {label}</li>
        ))}
      </ul>
    </div>
  );
}
