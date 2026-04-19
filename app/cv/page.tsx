"use client";

import { useState } from "react";

export default function CVPage() {
  const [printing, setPrinting] = useState(false);

  const handlePrint = () => {
    setPrinting(true);
    setTimeout(() => {
      window.print();
      setPrinting(false);
    }, 100);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        :root {
          --bg-primary: #0A0A0A;
          --bg-section: #0F0F0F;
          --bg-card: #141414;
          --bg-tag: #1A1A1A;
          --accent: #D4A853;
          --accent-light: #E8C97A;
          --accent-dim: rgba(212, 168, 83, 0.15);
          --accent-border: rgba(212, 168, 83, 0.3);
          --text-primary: #F0F0F0;
          --text-secondary: #A0A0A0;
          --text-muted: #606060;
          --border: #1E1E1E;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          background: var(--bg-primary);
          color: var(--text-primary);
          font-family: 'Space Grotesk', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        @media print {
          body { background: white !important; color: #111 !important; }
          .no-print { display: none !important; }
          .cv-container { max-width: 100%; padding: 0; background: white; color: #111; }
          .cv-header { background: #111 !important; border: none !important; border-radius: 0 !important; }
          .cv-header * { color: white !important; }
          .cv-header .accent { color: #B8942E !important; }
          .section { border-color: #ddd !important; }
          .section-title { color: #111 !important; border-color: #B8942E !important; }
          .tag { background: #eee !important; color: #333 !important; border: 1px solid #ccc !important; }
          .card { background: #f8f8f8 !important; border-color: #ddd !important; }
          .card h4 { color: #111 !important; }
          .card .role { color: #333 !important; }
          .card .period { color: #666 !important; }
          .card li, .card p { color: #333 !important; }
          .achievement { background: #f0f0f0 !important; border-color: #B8942E !important; }
          .achievement strong { color: #111 !important; }
          .achievement span { color: #333 !important; }
          .stat-box { background: #f8f8f8 !important; border-color: #ddd !important; }
          .stat-number { color: #B8942E !important; }
          .stat-label { color: #666 !important; }
          .skills-group { background: #f8f8f8 !important; border-color: #ddd !important; }
          .skills-group-title { color: #111 !important; }
          .contact-bar { background: #f5f5f5 !important; }
          .contact-bar span, .contact-bar a { color: #333 !important; }
          .edu-card { background: #f8f8f8 !important; border-color: #ddd !important; }
          .edu-honors { background: #f0f0f0 !important; color: #B8942E !important; }
          .summary { color: #333 !important; }
          .cv-footer { color: #999 !important; border-color: #ddd !important; }
        }

        .cv-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 20px;
        }

        .print-bar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 24px;
          background: rgba(10,10,10,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #1E1E1E;
        }
        .print-bar-left {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 16px;
          color: #D4A853;
          letter-spacing: -0.5px;
        }
        .print-bar-right { display: flex; gap: 10px; align-items: center; }
        .btn-back {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #A0A0A0;
          background: transparent;
          border: 1px solid #2A2A2A;
          padding: 8px 18px;
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .btn-back:hover { color: #F5F5F5; border-color: #444; }
        .print-btn {
          background: #D4A853;
          color: #0A0A0A;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          font-size: 13px;
          border: none;
          padding: 8px 20px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .print-btn:hover { background: #E8C97A; }

        .cv-header {
          margin-top: 64px;
          background: var(--bg-section);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 48px 40px 36px;
          position: relative;
          overflow: hidden;
        }
        .cv-header::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #D4A853, rgba(212,168,83,0.2), transparent);
        }
        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 16px;
        }
        .header-name {
          font-size: 36px;
          font-weight: 700;
          letter-spacing: -1px;
          line-height: 1.1;
          color: var(--text-primary);
        }
        .header-role {
          font-size: 13px;
          font-weight: 500;
          color: var(--accent);
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-top: 8px;
        }
        .header-contact {
          text-align: right;
          display: flex;
          flex-direction: column;
          gap: 5px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        .header-contact a {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s;
        }
        .header-contact a:hover { color: var(--accent); }

        .contact-bar {
          margin-top: 24px;
          padding: 12px 20px;
          background: var(--bg-card);
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        .contact-bar a { color: var(--accent); text-decoration: none; }
        .contact-bar a:hover { text-decoration: underline; }
        .divider-dot { color: #333; margin: 0 2px; }

        .summary {
          margin-top: 24px;
          font-size: 14px;
          line-height: 1.8;
          color: var(--text-secondary);
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-top: 24px;
        }
        .stat-box {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 16px 12px;
          text-align: center;
          transition: border-color 0.2s;
        }
        .stat-box:hover { border-color: var(--accent-border); }
        .stat-number {
          font-size: 22px;
          font-weight: 700;
          color: var(--accent);
          font-family: 'JetBrains Mono', monospace;
        }
        .stat-label {
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 4px;
        }

        .section {
          margin-top: 36px;
          border-top: 1px solid var(--border);
          padding-top: 28px;
        }
        .section-title {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 20px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--accent-border);
          display: inline-block;
        }

        .card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 24px 28px;
          margin-bottom: 14px;
          transition: border-color 0.2s;
          position: relative;
        }
        .card:hover { border-color: var(--accent-border); }
        .card::before {
          content: '';
          position: absolute;
          left: 0; top: 16px; bottom: 16px;
          width: 3px;
          background: #D4A853;
          border-radius: 0 3px 3px 0;
        }
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 4px;
        }
        .card h4 {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .card .period {
          font-size: 12px;
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
          white-space: nowrap;
        }
        .card .role {
          font-size: 13px;
          color: var(--accent);
          font-weight: 500;
          margin-bottom: 12px;
        }
        .card ul { list-style: none; padding: 0; }
        .card li {
          font-size: 13px;
          line-height: 1.7;
          color: var(--text-secondary);
          padding: 3px 0 3px 18px;
          position: relative;
        }
        .card li::before {
          content: '›';
          position: absolute;
          left: 0;
          color: var(--accent);
          font-size: 14px;
        }

        .achievements-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-top: 16px;
          margin-bottom: 8px;
        }
        .achievement {
          background: var(--accent-dim);
          border-left: 2px solid var(--accent);
          padding: 10px 14px;
          border-radius: 0 6px 6px 0;
          margin-bottom: 8px;
          font-size: 13px;
          line-height: 1.6;
        }
        .achievement strong { color: var(--accent-light); font-weight: 600; }
        .achievement span { color: var(--text-secondary); }

        .edu-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 22px 28px;
          transition: border-color 0.2s;
        }
        .edu-card:hover { border-color: var(--accent-border); }
        .edu-school { font-size: 15px; font-weight: 600; color: var(--text-primary); }
        .edu-affiliation { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
        .edu-degree { font-size: 13px; color: var(--text-secondary); margin-top: 5px; }
        .edu-period { font-size: 12px; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
        .edu-honors {
          background: var(--accent-dim);
          color: var(--accent);
          font-size: 12px;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 20px;
          white-space: nowrap;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .skills-group {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 18px;
          transition: border-color 0.2s;
        }
        .skills-group:hover { border-color: var(--accent-border); }
        .skills-group-title {
          font-size: 12px;
          font-weight: 600;
          color: var(--accent);
          letter-spacing: 0.5px;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .skills-group-title svg { width: 14px; height: 14px; opacity: 0.8; flex-shrink: 0; }
        .tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .tag {
          background: var(--bg-tag);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 20px;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .tag:hover { border-color: var(--accent-border); color: var(--text-primary); }

        .project-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 18px 20px;
          transition: border-color 0.2s;
        }
        .project-card:hover { border-color: var(--accent-border); }
        .project-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--accent);
          margin-bottom: 6px;
        }
        .project-desc {
          font-size: 12px;
          color: var(--text-secondary);
          line-height: 1.65;
          margin-bottom: 10px;
        }

        .cv-footer {
          margin-top: 40px;
          padding: 18px 0 32px;
          text-align: center;
          font-size: 12px;
          color: var(--text-muted);
          border-top: 1px solid var(--border);
        }

        @media (max-width: 640px) {
          .print-bar { padding: 10px 16px; }
          .print-bar-left { font-size: 14px; }
          .cv-header { padding: 32px 20px 24px; margin-top: 60px; }
          .header-name { font-size: 26px; }
          .header-top { flex-direction: column; }
          .header-contact { text-align: left; }
          .stats-row { grid-template-columns: repeat(2, 1fr); }
          .skills-grid { grid-template-columns: 1fr; }
          .project-grid { grid-template-columns: 1fr; }
          .card { padding: 18px 18px 18px 22px; }
          .card-header { flex-direction: column; }
          .edu-card { flex-direction: column; align-items: flex-start; }
          .contact-bar { flex-direction: column; text-align: center; gap: 4px; }
          .divider-dot { display: none; }
        }
      `}</style>

      {/* Top bar */}
      <div className="print-bar no-print">
        <span className="print-bar-left">Himanshu Acharya — CV</span>
        <div className="print-bar-right">
          <a href="/" className="btn-back">
            ← Back to Portfolio
          </a>
          <button className="print-btn" onClick={handlePrint}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
              <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
            </svg>
            {printing ? "Preparing…" : "Save as PDF"}
          </button>
        </div>
      </div>

      <div className="cv-container">

        {/* HEADER */}
        <div className="cv-header">
          <div className="header-top">
            <div>
              <div className="header-name">HIMANSHU ACHARYA</div>
              <div className="header-role">Business Analyst</div>
            </div>
            <div className="header-contact">
              <a href="mailto:himanshu.acharya2024@gmail.com">himanshu.acharya2024@gmail.com</a>
              <span>Pepsicola, Kathmandu, Nepal</span>
              <a href="tel:+9779868068763">+977-9868068763</a>
              <a href="https://www.linkedin.com/in/himanshu-acharya-168518135/" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/himanshu-acharya
              </a>
            </div>
          </div>

          <div className="contact-bar">
            <span>📧 himanshu.acharya2024@gmail.com</span>
            <span className="divider-dot">·</span>
            <span>📍 Kathmandu, Nepal</span>
            <span className="divider-dot">·</span>
            <span>📞 +977-9868068763</span>
            <span className="divider-dot">·</span>
            <a href="https://www.linkedin.com/in/himanshu-acharya-168518135/" target="_blank" rel="noopener noreferrer">
              🔗 LinkedIn
            </a>
          </div>

          <div className="summary">
            Highly analytical and results-driven Business Analyst with over 4 years of experience in leading data-driven
            decision-making to plan software phases from initiation to completion. Proven track record of managing and
            planning complex data-intensive projects, analyzing business processes, and implementing efficient software
            solutions. Dedicated and hardworking, with a strong belief in teamwork and delivering features on time.
            Possess robust technical knowledge, exceptional analytical skills, and a keen ability to identify problems and
            plan user-efficient solutions. Experienced across fintech, petroleum, HR, and B2B/B2C international markets.
          </div>

          <div className="stats-row">
            {[
              { n: "4+", l: "Years Exp" },
              { n: "5+", l: "Companies" },
              { n: "$20K", l: "Saved/Store" },
              { n: "80%", l: "Reports Auto" },
            ].map(({ n, l }) => (
              <div key={l} className="stat-box">
                <div className="stat-number">{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="section">
          <div className="section-title">Experience</div>

          <div className="card">
            <div className="card-header">
              <h4>INTUJI — SANEPA, KTM / PERTH, AUSTRALIA</h4>
              <span className="period">2024 – Present</span>
            </div>
            <div className="role">Business Analyst</div>
            <ul>
              <li>Analyze and translate Australian B2B and B2C client business needs into technical software solutions.</li>
              <li>Craft compelling software development proposals for competitive tenders across Australia, Ireland, USA, and UN organizations.</li>
              <li>Bridge the gap between client business requirements and development team execution across international markets.</li>
              <li>Collaborate with cross-functional teams across different timezones (AU/US/EU) to deliver client solutions.</li>
            </ul>
          </div>

          <div className="card">
            <div className="card-header">
              <h4>RARA LABS PVT LTD — KATHMANDU</h4>
              <span className="period">Nov 2023 – 2024</span>
            </div>
            <div className="role">Business Analyst</div>
            <ul>
              <li>Developed and maintained comprehensive documentation including BRDs, Functional Specifications, and process flow diagrams.</li>
              <li>Collaborated with the product owner to create impactful features for US-based Petro C-Store clients.</li>
              <li>Managed end-to-end implementation of enterprise-level software solutions from requirements gathering to UAT.</li>
              <li>Mapped POS data flows, identified reconciliation gaps, and designed automated payment matching with vendor deposits.</li>
              <li>Analyzed data patterns to get meaningful results using Google Sheets and custom automation scripts.</li>
            </ul>
            <div className="achievements-label">Key Achievements</div>
            <div className="achievement">
              <strong>$20K Saved Per Store</strong> — <span>Streamlined card reconciliation by mapping POS data to vendor payment deposits, eliminating manual reconciliation entirely.</span>
            </div>
            <div className="achievement">
              <strong>80% Reports Automated</strong> — <span>Developed business events recording features resulting in 80% of accounting reports being efficiently managed by the system.</span>
            </div>
            <div className="achievement">
              <strong>60% AP / 90% AR Traceability</strong> — <span>Increased company revenue by maintaining traceability of approximately 60% Accounts Payable and 90% Accounts Receivable.</span>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4>LOGICTIVE SOLUTIONS — KATHMANDU</h4>
              <span className="period">Apr 2024 – Present</span>
            </div>
            <div className="role">Business Analyst — Part Time</div>
            <ul>
              <li>Led and managed a cross-functional team using agile methodology from project initiation to completion.</li>
              <li>Analyzed and documented business processes, identifying gaps and determining software solutions.</li>
              <li>Collaborated with stakeholders to elicit requirements and translate them into functional specifications.</li>
              <li>Developed user stories and acceptance criteria, and assisted the team in functional testing.</li>
            </ul>
            <div className="achievements-label">Key Achievements</div>
            <div className="achievement">
              <strong>Rapid Delivery</strong> — <span>Delivered the first stable release (V1.0.0) of the Review Management System within 3 months through autonomous decision-making.</span>
            </div>
            <div className="achievement">
              <strong>Successful Launch</strong> — <span>Successfully launched the platform and provided valuable strategic advice on customer behavior and sales strategies.</span>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4>INFO DEVELOPERS — SANEPA</h4>
              <span className="period">Nov 2022 – Nov 2023</span>
            </div>
            <div className="role">Business Analyst</div>
            <ul>
              <li>Analyzed and documented business processes and workflows for the SANEPA government project.</li>
              <li>Collected and documented user stories and requirements from stakeholders and end-users.</li>
              <li>Created SRS documents and project overview reports for different applications.</li>
              <li>Handled product research, functionality definition, and closely involved in development lifecycle.</li>
            </ul>
          </div>
        </div>

        {/* EDUCATION */}
        <div className="section">
          <div className="section-title">Education</div>
          <div className="edu-card">
            <div>
              <div className="edu-school">Islington College, Kathmandu</div>
              <div className="edu-affiliation">Affiliated with London Metropolitan University</div>
              <div className="edu-degree">Bachelor in Programming (Hons)</div>
              <div className="edu-period">2018 – 2022</div>
            </div>
            <div className="edu-honors">First Class Honours</div>
          </div>
        </div>

        {/* SKILLS */}
        <div className="section">
          <div className="section-title">Skills & Expertise</div>
          <div className="skills-grid">
            {[
              {
                icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
                title: "Business Analysis & Documentation",
                skills: ["Requirements Gathering", "BRD", "SRS", "Functional Specs", "Process Flow Diagrams", "Gap Analysis", "Stakeholder Interviews", "Use Cases", "Acceptance Criteria", "User Stories"],
              },
              {
                icon: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
                title: "Programming & Data",
                skills: ["Python", "SQL", "JavaScript", "App Script", "Data Analysis", "Data Manipulation", "Data Modeling", "Database Querying", "API Integration", "Dashboard Prototyping"],
              },
              {
                icon: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
                title: "Project Management & Agile",
                skills: ["Agile", "Scrum", "Sprint Planning", "Backlog Management", "Project Planning", "SDLC", "Cross-functional Teams", "Risk Assessment", "Delivery Management"],
              },
              {
                icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
                title: "Communication & Stakeholders",
                skills: ["Client Presentations", "Requirements Workshops", "Tech-to-Business Translation", "Proposal Writing", "Tender Documentation", "Cross-cultural Communication", "Remote Collaboration"],
              },
              {
                icon: <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
                title: "Tools & Platforms",
                skills: ["Jira", "Confluence", "Excel (Advanced)", "Google Sheets", "Figma", "Miro", "Slack", "MS Teams", "QuickBooks", "Sumo Ledger", "Git/GitHub", "Vercel"],
              },
              {
                icon: <><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></>,
                title: "AI & Emerging Tech",
                skills: ["AI/LLM Integration", "Prompt Engineering", "Agentic Workflows", "AI Prototyping", "ChatGPT/Claude for BA", "MVP Validation", "Process Automation"],
              },
            ].map(({ icon, title, skills }) => (
              <div key={title} className="skills-group">
                <div className="skills-group-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                  {title}
                </div>
                <div className="tags">
                  {skills.map((s) => <span key={s} className="tag">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CORE COMPETENCIES */}
        <div className="section">
          <div className="section-title">Core Competencies</div>
          <div className="tags" style={{ gap: "8px" }}>
            {[
              "Problem & Pain Point Identification",
              "Persona Identification & Journey Mapping",
              "Business Process Definition & Optimization",
              "First Principle Thinking",
              "The 80/20 Rule (Pareto Principle)",
              "Detailed UX Analysis",
              "Fintech & Petroleum Expertise",
              "ERP & HRIS System Analysis",
              "Root Cause Analysis (Five Whys)",
              "B2B & B2C Solutions",
              "International Tender Writing",
            ].map((c) => (
              <span key={c} className="tag" style={{ padding: "7px 14px", fontSize: "12px" }}>{c}</span>
            ))}
          </div>
        </div>

        {/* PASSION PROJECTS */}
        <div className="section">
          <div className="section-title">Passion Projects</div>
          <div className="project-grid">
            {[
              { title: "🍳 Dish Inventor", desc: "An AI-powered app that randomly invents new dishes by combining ingredients and cuisines in creative ways.", tags: ["AI/LLM", "React"], status: "LIVE" },
              { title: "🌌 Space-Time Visualizer", desc: "A 3D visualization of Einstein's space-time fabric and gravity concepts built with Three.js and WebGL.", tags: ["Three.js", "WebGL"], status: "LIVE" },
              { title: "🔔 NotiMe", desc: "An AI-powered interactive notification platform rethinking how people receive and manage notifications.", tags: ["AI", "Notifications"], status: "In Progress" },
              { title: "🎮 Listen", desc: "A gamified social platform where entrepreneurs share their journey through milestones and achievements.", tags: ["Gamification", "Social"], status: "In Progress" },
            ].map(({ title, desc, tags, status }) => (
              <div key={title} className="project-card">
                <div className="project-title">{title}</div>
                <div className="project-desc">{desc}</div>
                <div className="tags">
                  {tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  <span className="tag" style={{ color: status === "LIVE" ? "#D4A853" : "#606060", borderColor: status === "LIVE" ? "rgba(212,168,83,0.4)" : undefined }}>
                    {status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-footer">
          Based in Kathmandu, Nepal · Available Globally · {new Date().getFullYear()}
        </div>
      </div>
    </>
  );
}
