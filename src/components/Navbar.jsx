import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/todos", label: "Todos", icon: "📋" },
    { path: "/posts", label: "Posts", icon: "📰" },
    { path: "/about", label: "About", icon: "ℹ️" },
    { path: "/contact", label: "Contact", icon: "📞" }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          {/* Brand */}
          <Link to="/" className="brand">
            <div className="logo-container">
               <div className="logo-glow"></div>
               <div className="logo">🌀</div>
            </div>
            <div className="brand-text">
              <span className="brand-title">SHAHAB UDDIN</span>
              <span className="brand-sub">WIND POWER</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu">
            <div className="nav-links-wrapper">
                {menuItems.map(item => (
                <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-link ${
                    location.pathname === item.path ? "active" : ""
                    }`}
                >
                    <span className="icon">{item.icon}</span>
                    <span className="label">{item.label}</span>
                </Link>
                ))}
            </div>
            <button className="cta-btn">Get Started</button>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`mobile-toggle ${isMenuOpen ? "open" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="bar top"></div>
            <div className="bar middle"></div>
            <div className="bar bottom"></div>
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`mobile-overlay ${isMenuOpen ? "open" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-header">
            <span className="mobile-brand">SHAHAB UDDIN</span>
            <button className="close-btn" onClick={() => setIsMenuOpen(false)}>×</button>
        </div>
        
        <div className="mobile-links">
            {menuItems.map(item => (
            <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`mobile-link ${
                location.pathname === item.path ? "active" : ""
                }`}
            >
                <span className="mobile-icon">{item.icon}</span>
                {item.label}
            </Link>
            ))}
        </div>
        <button className="mobile-cta">✨ Get Started</button>
      </div>

      <style>{`
        :root {
          --primary: #00d4ff;
          --secondary: #0083b0;
          --bg-dark: #0a0f12;
          --glass: rgba(255, 255, 255, 0.05);
          --glass-border: rgba(255, 255, 255, 0.1);
          --text-main: #e2e8f0;
          --text-muted: #a0aec0;
        }

        * {
            box-sizing: border-box;
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(10, 15, 18, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--glass-border);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        .nav-inner {
          max-width: 1280px;
          margin: auto;
          padding: 0 24px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* --- Brand Design --- */
        .brand {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          z-index: 1001;
        }

        .logo-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo {
          width: 42px;
          height: 42px;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02));
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          z-index: 2;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        .logo-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          background: var(--primary);
          filter: blur(20px);
          opacity: 0.4;
          border-radius: 50%;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .brand-title {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: 0.5px;
          color: white;
          text-transform: uppercase;
          background: linear-gradient(90deg, #fff, #a5f3fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-sub {
          font-size: 9px;
          color: var(--primary);
          letter-spacing: 2px;
          font-weight: 600;
          text-transform: uppercase;
        }

        /* --- Desktop Menu --- */
        .desktop-menu {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .nav-links-wrapper {
          display: flex;
          background: rgba(255, 255, 255, 0.03);
          padding: 5px;
          border-radius: 50px; /* Pill shape */
          border: 1px solid var(--glass-border);
        }

        .nav-link {
          color: var(--text-muted);
          text-decoration: none;
          padding: 10px 20px;
          border-radius: 40px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: white;
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-link.active {
          color: #0f172a;
          background: var(--primary);
          font-weight: 700;
          box-shadow: 0 0 15px rgba(0, 212, 255, 0.4);
        }

        .cta-btn {
          padding: 10px 24px;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
          background: rgba(255,255,255,0.05);
          color: white;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }

        .cta-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
          background: rgba(0, 212, 255, 0.1);
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
        }

        /* --- Mobile Toggle --- */
        .mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          width: 40px;
          height: 40px;
          cursor: pointer;
          position: relative;
          z-index: 1002;
        }

        .bar {
          position: absolute;
          left: 5px;
          width: 30px;
          height: 2px;
          background: white;
          border-radius: 2px;
          transition: 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55);
        }
        .top { top: 12px; }
        .middle { top: 19px; }
        .bottom { top: 26px; }

        .mobile-toggle.open .top { transform: translateY(7px) rotate(45deg); background: #ff4757; }
        .mobile-toggle.open .middle { opacity: 0; }
        .mobile-toggle.open .bottom { transform: translateY(-7px) rotate(-45deg); background: #ff4757; }

        /* --- Mobile Side Menu --- */
        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 300px;
          height: 100vh;
          background: #0f171e;
          transition: 0.5s cubic-bezier(0.77, 0, 0.18, 1);
          padding: 24px;
          z-index: 999;
          display: flex;
          flex-direction: column;
          border-left: 1px solid var(--glass-border);
          box-shadow: -10px 0 30px rgba(0,0,0,0.5);
        }

        .mobile-menu.open { right: 0; }

        .mobile-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 40px;
            padding-bottom: 20px;
            border-bottom: 1px solid var(--glass-border);
        }

        .mobile-brand {
            font-size: 18px;
            font-weight: 800;
            color: white;
            letter-spacing: 1px;
        }

        .close-btn {
            background: none;
            border: none;
            color: var(--text-muted);
            font-size: 30px;
            cursor: pointer;
        }

        .mobile-links {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .mobile-link {
          color: var(--text-muted);
          text-decoration: none;
          padding: 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 16px;
          font-weight: 500;
          transition: 0.3s;
          border: 1px solid transparent;
        }

        .mobile-link:hover {
            background: rgba(255,255,255,0.03);
            color: white;
        }

        .mobile-link.active {
          background: linear-gradient(90deg, rgba(0, 212, 255, 0.1), transparent);
          border-left: 3px solid var(--primary);
          color: var(--primary);
        }

        .mobile-cta {
          margin-top: auto;
          padding: 18px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: #000;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
        }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(5px);
          opacity: 0;
          pointer-events: none;
          transition: 0.4s;
          z-index: 998;
        }

        .mobile-overlay.open { opacity: 1; pointer-events: auto; }

        @media (max-width: 960px) {
          .desktop-menu { display: none; }
          .mobile-toggle { display: block; }
        }
      `}</style>
    </>
  );
}

export default Navbar;