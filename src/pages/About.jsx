import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        
        {/* Header Section */}
        <div className="about-header">
          <div className="badge">ℹ️ Information</div>
          <h1 className="about-title">About Explorer App</h1>
          <p className="about-subtitle">A React-based Todo & Posts Management Application</p>
        </div>

        {/* Intro Card */}
        <div className="about-card intro-card">
          <h2 className="section-title">🚀 About This Project</h2>
          <p className="about-text">
            This React application was built as part of an academic assignment to demonstrate 
            modern web development skills. It features a complete Todo Management system and 
            a Posts Explorer that fetches live data from the JSONPlaceholder API.
          </p>
        </div>

        {/* Developer Info (Updated Data) */}
        <div className="about-card highlight-card">
          <h2 className="section-title">👨‍💻 Developer Profile</h2>
          <div className="developer-grid">
            <div className="dev-avatar">SU</div>
            <div className="dev-details">
              <div className="info-row">
                <span className="info-label">Name</span>
                <span className="info-value">Shahab Uddin</span>
              </div>
              <div className="info-row">
                <span className="info-label">Class Roll</span>
                <span className="info-value">19</span>
              </div>
              <div className="info-row">
                <span className="info-label">Course</span>
                <span className="info-value">React Assignment</span>
              </div>
              <div className="info-row">
                <span className="info-label">Submitted To</span>
                <span className="info-value">Muktar Mridha Sir</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="two-col-grid">
            <div className="about-card">
            <h2 className="section-title">🎯 Key Features</h2>
            <ul className="feature-list">
                <li><span>📝</span> Todo CRUD Operations</li>
                <li><span>📰</span> Posts Explorer & Reader</li>
                <li><span>🎨</span> Modern Glassmorphism UI</li>
                <li><span>📱</span> Fully Responsive Layout</li>
            </ul>
            </div>

            <div className="about-card">
            <h2 className="section-title">🛠️ Tech Stack</h2>
            <div className="tech-stack">
                <span className="tech-pill">React.js</span>
                <span className="tech-pill">React Router</span>
                <span className="tech-pill">CSS3 Variables</span>
                <span className="tech-pill">REST API</span>
                <span className="tech-pill">LocalStorage</span>
            </div>
            </div>
        </div>

        {/* Footer Navigation */}
        <div className="about-footer">
          <Link to="/" className="back-home-btn">
            ← Back to Home
          </Link>
          <div className="copyright">
            © 2024 Shahab Uddin (Roll: 19). All rights reserved.
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

        .about-container {
          min-height: 100vh;
          background-color: #0f172a;
          background-image: 
            radial-gradient(at 0% 0%, rgba(56, 189, 248, 0.15) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(99, 102, 241, 0.15) 0px, transparent 50%);
          font-family: 'Inter', sans-serif;
          color: #e2e8f0;
          padding: 40px 20px;
        }

        .about-content {
          max-width: 900px;
          margin: 0 auto;
        }

        /* Header */
        .about-header {
          text-align: center;
          margin-bottom: 50px;
          animation: fadeInDown 0.8s ease-out;
        }

        .badge {
          display: inline-block;
          background: rgba(99, 102, 241, 0.1);
          color: #818cf8;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 15px;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .about-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #fff 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-subtitle {
          color: #64748b;
          font-size: 1.1rem;
        }

        /* Cards Generic */
        .about-card {
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 25px;
          transition: transform 0.3s ease, border-color 0.3s ease;
          animation: fadeInUp 0.8s ease-out both;
        }
        
        .about-card:hover {
          border-color: rgba(56, 189, 248, 0.3);
          transform: translateY(-2px);
        }

        .section-title {
          color: #38bdf8;
          font-size: 1.2rem;
          margin-bottom: 20px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .about-text {
          line-height: 1.7;
          color: #cbd5e1;
          font-size: 1.05rem;
        }

        /* Intro Card specific */
        .intro-card {
          border-left: 4px solid #38bdf8;
        }

        /* Developer Profile */
        .highlight-card {
          background: linear-gradient(145deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8));
          animation-delay: 0.2s;
        }

        .developer-grid {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .dev-avatar {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, #38bdf8, #818cf8);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: 800;
          color: white;
          box-shadow: 0 10px 25px rgba(56, 189, 248, 0.2);
          flex-shrink: 0;
        }

        .dev-details {
          flex-grow: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .info-row {
          display: flex;
          flex-direction: column;
        }

        .info-label {
          font-size: 0.8rem;
          color: #64748b;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .info-value {
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
        }

        /* 2 Column Layout */
        .two-col-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          animation-delay: 0.4s;
        }

        /* Feature List */
        .feature-list {
          list-style: none;
          padding: 0;
          display: grid;
          gap: 15px;
        }

        .feature-list li {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255,255,255,0.03);
          padding: 12px;
          border-radius: 10px;
          font-weight: 500;
        }

        /* Tech Stack */
        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .tech-pill {
          background: rgba(56, 189, 248, 0.1);
          color: #38bdf8;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          border: 1px solid rgba(56, 189, 248, 0.1);
        }

        /* Footer */
        .about-footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
          animation: fadeInUp 1s ease-out;
        }

        .back-home-btn {
          color: #94a3b8;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s;
        }

        .back-home-btn:hover {
          color: #38bdf8;
        }

        .copyright {
          color: #64748b;
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .developer-grid {
            flex-direction: column;
            text-align: center;
          }
          .dev-details {
            grid-template-columns: 1fr;
            width: 100%;
          }
          .two-col-grid {
            grid-template-columns: 1fr;
          }
          .about-title { font-size: 2.2rem; }
          .about-footer {
            flex-direction: column;
            gap: 15px;
          }
        }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default About;