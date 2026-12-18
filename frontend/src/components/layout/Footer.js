import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <>
    <div className="footer-tricolor" />
    <footer className="govexam-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="navbar-logo-icon" style={{ background: 'var(--saffron-500)', color: 'var(--navy-900)' }}>🏛️</div>
            <span className="navbar-brand-text">Gov<span style={{ color: 'var(--saffron-400)' }}>Exam</span></span>
          </div>
          <p>India's centralised platform for government exam notifications and online application management. Apply smarter, not harder.</p>
        </div>
        <div className="footer-col">
          <h5>Candidates</h5>
          <ul className="footer-links">
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/exams">Browse Exams</Link></li>
            <li><Link to="/login">Track Application</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Resources</h5>
          <ul className="footer-links">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Exam Calendar</a></li>
            <li><a href="#">Admit Cards</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Legal</h5>
          <ul className="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Disclaimer</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom" style={{ maxWidth: 1280, margin: '0 auto' }}>
        <span>© {new Date().getFullYear()} GovExam Platform. For educational purposes.</span>
        <span>Made with 🇮🇳 in India</span>
      </div>
    </footer>
  </>
);

export default Footer;
