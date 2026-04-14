"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const COURSES = [
  {
    id: "react",
    title: "React",
    desc: "Learn React from basics to advanced",
    icon: "⚛",
    color: "#378ADD",
    bg: "rgba(55,138,221,0.1)",
    border: "rgba(55,138,221,0.2)",
    progress: 65,
    lessons: 24,
    hours: "8h 30m",
    badge: "In progress",
    badgeBg: "rgba(55,138,221,0.12)",
    badgeColor: "#85B7EB",
  },
  {
    id: "node",
    title: "Node.js",
    desc: "Learn Node from basics to advanced",
    icon: "⬡",
    color: "#1D9E75",
    bg: "rgba(29,158,117,0.1)",
    border: "rgba(29,158,117,0.2)",
    progress: 30,
    lessons: 20,
    hours: "6h 15m",
    badge: "In progress",
    badgeBg: "rgba(29,158,117,0.12)",
    badgeColor: "#5DCAA5",
  },
  {
    id: "fullstack",
    title: "Full Stack",
    desc: "Learn Full Stack from basics to advanced",
    icon: "◈",
    color: "#7F77DD",
    bg: "rgba(127,119,221,0.1)",
    border: "rgba(127,119,221,0.2)",
    progress: 0,
    lessons: 36,
    hours: "12h 00m",
    badge: "Not started",
    badgeBg: "rgba(127,119,221,0.1)",
    badgeColor: "#AFA9EC",
  },
];

export default function Dashboard() {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [active, setActive] = useState("courses");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { router.push("/login"); return; }
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/profile`, {
        headers: { Authorization: token },
      })
      .then(res => setUser(res.data))
      .catch(() => router.push("/login"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const totalProgress = Math.round(COURSES.reduce((s, c) => s + c.progress, 0) / COURSES.length);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=DM+Serif+Display&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .dash-root {
          min-height: 100vh;
          background: #0d0d0f;
          color: #f0ede8;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: column;
        }

        /* NAV */
        .nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 2.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          position: sticky;
          top: 0;
          background: rgba(13,13,15,0.9);
          backdrop-filter: blur(12px);
          z-index: 10;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .brand-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, #7F77DD, #534AB7);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }

        .brand-name {
          font-family: 'DM Serif Display', serif;
          font-size: 17px;
          color: #f0ede8;
        }

        .nav-links {
          display: flex;
          gap: 4px;
        }

        .nav-link {
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 13px;
          color: #666;
          cursor: pointer;
          transition: all 0.15s;
          border: none;
          background: none;
          font-family: 'DM Sans', sans-serif;
        }

        .nav-link:hover { color: #f0ede8; background: rgba(255,255,255,0.05); }
        .nav-link.active { color: #f0ede8; background: rgba(127,119,221,0.12); }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(127,119,221,0.2);
          border: 1px solid rgba(127,119,221,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 500;
          color: #AFA9EC;
        }

        .logout-btn {
          padding: 7px 14px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.1);
          background: none;
          color: #888;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.15s;
        }

        .logout-btn:hover { color: #f0ede8; border-color: rgba(255,255,255,0.2); }

        /* MAIN */
        .main {
          flex: 1;
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
          padding: 2.5rem 2rem;
        }

        /* HERO */
        .hero {
          margin-bottom: 2.5rem;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .hero-greeting {
          font-family: 'DM Serif Display', serif;
          font-size: 32px;
          letter-spacing: -0.01em;
          color: #f0ede8;
          margin-bottom: 6px;
        }

        .hero-sub {
          font-size: 14px;
          color: #666;
          font-weight: 300;
        }

        .overall-progress {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 20px;
          background: rgba(127,119,221,0.08);
          border: 1px solid rgba(127,119,221,0.15);
          border-radius: 12px;
        }

        .progress-ring-wrap { position: relative; width: 44px; height: 44px; }

        .progress-label {
          font-size: 12px;
          color: #888;
          margin-bottom: 2px;
        }

        .progress-value {
          font-size: 18px;
          font-weight: 500;
          color: #f0ede8;
        }

        /* STAT CARDS */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 2.5rem;
        }

        .stat-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 1.25rem;
          transition: border-color 0.2s;
        }

        .stat-card:hover { border-color: rgba(255,255,255,0.12); }

        .stat-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          margin-bottom: 12px;
        }

        .stat-num {
          font-size: 26px;
          font-weight: 500;
          color: #f0ede8;
          line-height: 1;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 12px;
          color: #555;
          font-weight: 300;
        }

        /* SECTION HEADER */
        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .section-title {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #555;
        }

        /* COURSE CARDS */
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .course-card {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 1.5rem;
          transition: border-color 0.2s, transform 0.2s;
          cursor: pointer;
        }

        .course-card:hover {
          border-color: rgba(255,255,255,0.14);
          transform: translateY(-2px);
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 14px;
        }

        .course-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .course-badge {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 500;
        }

        .course-title {
          font-size: 16px;
          font-weight: 500;
          color: #f0ede8;
          margin-bottom: 5px;
        }

        .course-desc {
          font-size: 13px;
          color: #555;
          font-weight: 300;
          margin-bottom: 1.25rem;
          line-height: 1.5;
        }

        .course-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 14px;
        }

        .meta-item {
          font-size: 12px;
          color: #555;
        }

        .meta-item span {
          color: #888;
          margin-right: 4px;
        }

        .progress-track {
          height: 4px;
          border-radius: 999px;
          background: rgba(255,255,255,0.06);
          overflow: hidden;
          margin-bottom: 8px;
        }

        .progress-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 0.6s ease;
        }

        .progress-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .progress-pct {
          font-size: 12px;
          color: #555;
        }

        .continue-btn {
          font-size: 12px;
          font-weight: 500;
          color: #7F77DD;
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.15s;
        }

        .continue-btn:hover { color: #AFA9EC; }

        @media (max-width: 640px) {
          .nav { padding: 14px 1rem; }
          .main { padding: 1.5rem 1rem; }
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .hero { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="dash-root">
        <nav className="nav">
          <div className="nav-brand">
            <div className="brand-icon">◈</div>
            <span className="brand-name">LearnFlow</span>
          </div>
          <div className="nav-links">
            {["courses", "explore", "progress"].map(tab => (
              <button
                key={tab}
                className={`nav-link${active === tab ? " active" : ""}`}
                onClick={() => setActive(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="nav-right">
            {user && (
              <div className="avatar">
                {user.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
              </div>
            )}
            <button className="logout-btn" onClick={handleLogout}>Log out</button>
          </div>
        </nav>

        <main className="main">
          <div className="hero">
            <div>
              <h1 className="hero-greeting">
                {user ? `Hey, ${user.name.split(" ")[0]}.` : "Welcome back."}
              </h1>
              <p className="hero-sub">You have 2 courses in progress. Keep going!</p>
            </div>
            <div className="overall-progress">
              <svg width="44" height="44" viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(127,119,221,0.15)" strokeWidth="3" />
                <circle
                  cx="22" cy="22" r="18"
                  fill="none"
                  stroke="#7F77DD"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 18}`}
                  strokeDashoffset={`${2 * Math.PI * 18 * (1 - totalProgress / 100)}`}
                  transform="rotate(-90 22 22)"
                />
                <text x="22" y="26" textAnchor="middle" fill="#f0ede8" fontSize="11" fontFamily="DM Sans" fontWeight="500">
                  {totalProgress}%
                </text>
              </svg>
              <div>
                <p className="progress-label">Overall progress</p>
                <p className="progress-value">{totalProgress}% done</p>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            {[
              { icon: "📚", bg: "rgba(55,138,221,0.12)", num: "3", label: "Enrolled courses" },
              { icon: "⏱", bg: "rgba(29,158,117,0.12)", num: "14", label: "Hours learned" },
              { icon: "✓", bg: "rgba(127,119,221,0.12)", num: "1", label: "Completed" },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
                <p className="stat-num">{s.num}</p>
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="section-header">
            <span className="section-title">Your courses</span>
          </div>

          <div className="courses-grid">
            {COURSES.map(course => (
              <div key={course.id} className="course-card">
                <div className="card-top">
                  <div className="course-icon" style={{ background: course.bg, border: `1px solid ${course.border}` }}>
                    {course.icon}
                  </div>
                  <span
                    className="course-badge"
                    style={{ background: course.badgeBg, color: course.badgeColor }}
                  >
                    {course.badge}
                  </span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.desc}</p>
                <div className="course-meta">
                  <span className="meta-item"><span>◻</span>{course.lessons} lessons</span>
                  <span className="meta-item"><span>◷</span>{course.hours}</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%`, background: course.color }}
                  />
                </div>
                <div className="progress-footer">
                  <span className="progress-pct">{course.progress}% complete</span>
                  <button className="continue-btn">
                    {course.progress > 0 ? "Continue →" : "Start →"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}