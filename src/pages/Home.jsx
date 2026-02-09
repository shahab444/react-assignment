import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <div className="content-wrapper">
        
        {/* Header Section */}
        <header className="header-section">
          <div className="badge">🚀 Assignment Project</div>
          <h1 className="main-title">
            Welcome to <span className="highlight">Explorer App</span>
          </h1>
          <p className="subtitle">
            Manage your daily tasks and explore creative posts in one place.
          </p>
        </header>

        {/* Main Grid Layout */}
        <div className="bento-grid">
          
          {/* Student Identity Card (Main Feature) */}
          <div className="grid-item student-card">
            <div className="card-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="student-details">
              <div className="avatar-placeholder">SU</div>
              <div className="info-group">
                <h3>Shahab Uddin</h3>
                <span className="role">Student / Developer</span>
              </div>
              <div className="divider"></div>
              <div className="meta-row">
                <div className="meta-item">
                  <span className="label">Roll Number</span>
                  <span className="value">19</span>
                </div>
                <div className="meta-item">
                  <span className="label">Course</span>
                  <span className="value">React Assignment</span>
                </div>
              </div>
              <div className="meta-row">
                <div className="meta-item">
                  <span className="label">Submitted To</span>
                  <span className="value">Muktar Mridha Sir</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Cards */}
          <Link to="/todos" className="grid-item nav-card todo-card">
            <div className="icon-box">✅</div>
            <div className="nav-content">
              <h2>Todo Manager</h2>
              <p>Track your daily tasks & progress</p>
              <span className="arrow-btn">Go to App &rarr;</span>
            </div>
          </Link>

          <Link to="/posts" className="grid-item nav-card post-card">
            <div className="icon-box">📰</div>
            <div className="nav-content">
              <h2>Read Posts</h2>
              <p>Explore articles & updates</p>
              <span className="arrow-btn">Read Now &rarr;</span>
            </div>
          </Link>
        </div>

        {/* Tech Stack Strip */}
        <div className="tech-strip">
          <span>Built with:</span>
          <div className="tech-pill">⚛️ React</div>
          <div className="tech-pill">🔄 Router</div>
          <div className="tech-pill">🎨 CSS3</div>
          <div className="tech-pill">📡 REST API</div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>&copy; 2024 React Assignment. Crafted by <span className="author">Shahab Uddin</span> (Roll: 19)</p>
        </footer>

      </div>

      {/* STYLES */}
      <style>{`
        /* Reset & Base */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap');

        .home-container {
          min-height: 100vh;
          background-color: #0f172a;
          background-image: 
            radial-gradient(at 0% 0%, rgba(56, 189, 248, 0.15) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.15) 0px, transparent 50%);
          font-family: 'Inter', sans-serif;
          color: white;
          padding: 40px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .content-wrapper {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
        }

        /* Header */
        .header-section {
          text-align: center;
          margin-bottom: 50px;
          animation: fadeDown 0.8s ease-out;
        }

        .badge {
          display: inline-block;
          background: rgba(56, 189, 248, 0.1);
          color: #38bdf8;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 15px;
          border: 1px solid rgba(56, 189, 248, 0.2);
        }

        .main-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 10px;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .highlight {
          background: linear-gradient(135deg, #38bdf8 0%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          color: #94a3b8;
          font-size: 1.1rem;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Bento Grid */
        .bento-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1fr;
          gap: 24px;
          margin-bottom: 50px;
        }

        .grid-item {
          background: rgba(30, 41, 59, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          backdrop-filter: blur(12px);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        /* Student Card Style */
        .student-card {
          padding: 25px;
          background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9));
          display: flex;
          flex-direction: column;
          animation: fadeUp 0.8s ease-out 0.2s both;
        }

        .card-header {
          display: flex;
          gap: 8px;
          margin-bottom: 25px;
        }

        .dot { width: 12px; height: 12px; border-radius: 50%; }
        .red { background: #ef4444; }
        .yellow { background: #f59e0b; }
        .green { background: #10b981; }

        .student-details {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .avatar-placeholder {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 15px;
          box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
        }

        .info-group h3 {
          font-size: 1.5rem;
          margin-bottom: 4px;
        }

        .role {
          color: #94a3b8;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.1);
          margin: 20px 0;
        }

        .meta-row {
          width: 100%;
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .label { font-size: 0.75rem; color: #64748b; text-transform: uppercase; }
        .value { font-size: 1rem; font-weight: 600; color: #e2e8f0; }

        /* Navigation Cards */
        .nav-card {
          padding: 30px;
          text-decoration: none;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
        }
        
        .nav-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          border-color: rgba(255,255,255,0.2);
        }

        .todo-card {
          animation: fadeUp 0.8s ease-out 0.3s both;
          background: linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(99, 102, 241, 0.1) 100%);
        }

        .post-card {
          animation: fadeUp 0.8s ease-out 0.4s both;
          background: linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(56, 189, 248, 0.1) 100%);
        }

        .icon-box {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .nav-content h2 {
          font-size: 1.8rem;
          margin-bottom: 8px;
        }

        .nav-content p {
          color: #94a3b8;
          margin-bottom: 20px;
          font-size: 0.95rem;
        }

        .arrow-btn {
          font-weight: 600;
          color: #38bdf8;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: gap 0.2s;
        }
        
        .nav-card:hover .arrow-btn {
          gap: 10px;
          color: #fff;
        }

        /* Tech Strip */
        .tech-strip {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          padding: 20px;
          border-top: 1px solid rgba(255,255,255,0.05);
          animation: fadeIn 1s ease-out 0.6s both;
        }

        .tech-strip span { color: #64748b; font-size: 0.9rem; margin-right: 10px; }

        .tech-pill {
          background: rgba(255,255,255,0.05);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.85rem;
          color: #cbd5e1;
          border: 1px solid rgba(255,255,255,0.05);
        }

        /* Footer */
        .footer {
          margin-top: 30px;
          text-align: center;
          color: #475569;
          font-size: 0.85rem;
        }
        
        .author { color: #94a3b8; font-weight: 600; }

        /* Responsive */
        @media (max-width: 850px) {
          .bento-grid {
            grid-template-columns: 1fr;
          }
          .main-title { font-size: 2.5rem; }
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default Home;