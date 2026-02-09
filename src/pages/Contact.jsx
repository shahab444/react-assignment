import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        
        {/* Header */}
        <div className="page-header">
          <div className="badge">📞 Support</div>
          <h1 className="page-title">Get in Touch</h1>
          <p className="page-subtitle">Have questions or feedback? We'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          
          {/* Left Column: Contact Info & Dev Profile */}
          <div className="info-column">
            
            {/* Developer Card */}
            <div className="glass-card dev-card">
              <div className="card-header">
                <h3>👨‍💻 Developer Info</h3>
              </div>
              <div className="dev-profile">
                <div className="avatar-circle">SU</div>
                <div className="dev-text">
                  <div className="dev-name">Shahab Uddin</div>
                  <div className="dev-role">Roll: 19 | React Developer</div>
                </div>
              </div>
              <div className="info-list">
                <div className="info-item">
                   <span className="label">Course:</span>
                   <span className="value">React Assignment</span>
                </div>
                <div className="info-item">
                   <span className="label">Submitted To:</span>
                   <span className="value">Muktar Mridha Sir</span>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="glass-card contact-details-card">
              <div className="card-header">
                <h3>📍 Contact Info</h3>
              </div>
              <ul className="contact-list">
                <li>
                  <span className="icon-box">📧</span>
                  <div>
                    <span className="contact-label">Email</span>
                    <span className="contact-value">contact@shahab.dev</span>
                  </div>
                </li>
                <li>
                  <span className="icon-box">📱</span>
                  <div>
                    <span className="contact-label">Phone</span>
                    <span className="contact-value">+880 1234 567890</span>
                  </div>
                </li>
                <li>
                  <span className="icon-box">🏢</span>
                  <div>
                    <span className="contact-label">Location</span>
                    <span className="contact-value">Dhaka, Bangladesh</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="form-column">
            <div className="glass-card form-card">
              <h2 className="form-title">Send a Message</h2>
              
              {submitted && (
                <div className="success-banner">
                  ✅ Message sent successfully!
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message 🚀
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="page-footer">
          <Link to="/" className="back-link">← Back to Home</Link>
          <p>© 2024 Shahab Uddin (Roll: 19). All rights reserved.</p>
        </div>

      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&display=swap');

        .contact-container {
          min-height: 100vh;
          background-color: #0f172a;
          background-image: 
            radial-gradient(at 0% 0%, rgba(56, 189, 248, 0.1) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(99, 102, 241, 0.1) 0px, transparent 50%);
          font-family: 'Inter', sans-serif;
          color: #e2e8f0;
          padding: 40px 20px;
        }

        .contact-wrapper {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* Header */
        .page-header {
          text-align: center;
          margin-bottom: 50px;
          animation: fadeInDown 0.8s ease-out;
        }

        .badge {
          display: inline-block;
          background: rgba(56, 189, 248, 0.1);
          color: #38bdf8;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 15px;
          border: 1px solid rgba(56, 189, 248, 0.2);
        }

        .page-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #fff 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .page-subtitle {
          color: #94a3b8;
          font-size: 1.1rem;
        }

        /* Grid Layout */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 30px;
          margin-bottom: 50px;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        /* Glass Cards Generic */
        .glass-card {
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        .card-header h3 {
          font-size: 1.1rem;
          color: #38bdf8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        /* Developer Card */
        .dev-profile {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .avatar-circle {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          color: white;
          font-size: 1.2rem;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.3);
        }

        .dev-name {
          font-size: 1.2rem;
          font-weight: 700;
          color: white;
        }

        .dev-role {
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .info-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          padding: 8px 0;
          border-bottom: 1px solid rgba(255,255,255,0.03);
        }

        .info-item .label { color: #64748b; }
        .info-item .value { color: #e2e8f0; font-weight: 500; }

        /* Contact Details Card */
        .contact-details-card {
          margin-top: 25px;
        }

        .contact-list {
          list-style: none;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-list li {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .icon-box {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .contact-label {
          display: block;
          font-size: 0.75rem;
          color: #64748b;
          text-transform: uppercase;
        }

        .contact-value {
          font-size: 0.95rem;
          color: #e2e8f0;
          font-weight: 500;
        }

        /* Form Column */
        .form-title {
          font-size: 1.5rem;
          color: white;
          margin-bottom: 25px;
        }

        .success-banner {
          background: rgba(16, 185, 129, 0.2);
          color: #34d399;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 20px;
          border: 1px solid rgba(16, 185, 129, 0.2);
          text-align: center;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px 16px;
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: white;
          font-family: 'Inter', sans-serif;
          transition: all 0.3s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #38bdf8;
          box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.1);
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #38bdf8, #2563eb);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(56, 189, 248, 0.2);
        }

        /* Footer */
        .page-footer {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #64748b;
          font-size: 0.9rem;
        }

        .back-link {
          color: #94a3b8;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s;
        }

        .back-link:hover {
          color: #38bdf8;
        }

        /* Responsive */
        @media (max-width: 800px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
          .page-footer {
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

export default Contact;