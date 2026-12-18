import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ExamCard from '../../components/candidate/ExamCard';
import { examService, categoryService } from '../../services';
import { PageLoader } from '../../components/common';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      examService.getFeatured().catch(() => ({ data: [] })),
      categoryService.getActive().catch(() => ({ data: [] })),
    ]).then(([featRes, catRes]) => {
      setFeatured(featRes.data || []);
      setCategories(catRes.data || []);
    }).finally(() => setLoading(false));
  }, []);

  const categoryIcons = ['🏦', '🛡️', '⚖️', '🏥', '🚂', '✉️', '🏫', '⚡'];

  return (
    <div className="app-shell">
      <Navbar />

      {/* Hero */}
      <section className="hero-section">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-eyebrow">🇮🇳 Official Government Exam Portal</div>
          <h1 className="hero-title">
            Your Gateway to<br />
            <span>Government Jobs</span>
          </h1>
          <p className="hero-sub">
            Discover, apply, and track thousands of government exam notifications in one place. 
            From UPSC to SSC, Banking to Railways — all updated daily.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-accent btn-lg">
              Start Free — Register Now
            </Link>
            <Link to="/exams" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)' }}>
              Browse Exams
            </Link>
          </div>
          <div className="hero-stats">
            {[
              { value: '500+', label: 'Active Exams' },
              { value: '2L+', label: 'Registered Candidates' },
              { value: '50+', label: 'Organisations' },
              { value: '98%', label: 'Satisfaction Rate' },
            ].map(s => (
              <div key={s.label} className="hero-stat-item">
                <div className="hero-stat-value">{s.value}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ background: 'var(--white)', padding: '64px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: 'var(--navy-600)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Simple Process</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 48 }}>Apply in 3 Easy Steps</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
            {[
              { step: '01', icon: '📋', title: 'Register & Verify', desc: 'Create your free account and verify your email to get started.' },
              { step: '02', icon: '🔍', title: 'Find Your Exam', desc: 'Search and filter from hundreds of government exam notifications.' },
              { step: '03', icon: '📤', title: 'Apply & Track', desc: 'Submit your application and track its status in real-time.' },
            ].map(s => (
              <div key={s.step} style={{ padding: 28, borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', textAlign: 'left', position: 'relative' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--navy-200, #bfdbfe)', position: 'absolute', top: 20, right: 24, fontFamily: 'var(--font-display)', opacity: 0.4, fontSize: 40 }}>{s.step}</div>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section style={{ background: 'var(--gray-50)', padding: '64px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <div>
                <p style={{ color: 'var(--navy-600)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Explore by Category</p>
                <h2 style={{ fontSize: 26, fontWeight: 700 }}>All Exam Categories</h2>
              </div>
              <Link to="/exams" className="btn btn-outline">View All Exams →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
              {categories.map((cat, i) => (
                <Link key={cat.id} to={`/exams?categoryId=${cat.id}`}
                  style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'var(--white)', borderRadius: 'var(--radius-lg)',
                    padding: '20px 16px', textAlign: 'center',
                    border: '1px solid var(--gray-200)',
                    transition: 'all 0.2s ease', cursor: 'pointer',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--navy-500)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{categoryIcons[i % categoryIcons.length]}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)' }}>{cat.name}</div>
                    {cat.examCount > 0 && (
                      <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>{cat.examCount} exams</div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Exams */}
      {!loading && featured.length > 0 && (
        <section style={{ background: 'var(--white)', padding: '64px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <div>
                <p style={{ color: 'var(--saffron-600)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>⭐ Featured</p>
                <h2 style={{ fontSize: 26, fontWeight: 700 }}>Latest Exam Notifications</h2>
              </div>
              <Link to="/exams" className="btn btn-outline">All Exams →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {featured.slice(0, 6).map(exam => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section style={{
        background: 'linear-gradient(135deg, var(--navy-900), var(--navy-700))',
        padding: '64px 24px', textAlign: 'center'
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ color: 'var(--white)', fontSize: 32, fontWeight: 700, marginBottom: 12 }}>
            Don't Miss Any Notification
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, marginBottom: 28, lineHeight: 1.7 }}>
            Register today to receive instant notifications for new government exam postings, application deadlines, and admit card releases.
          </p>
          <Link to="/register" className="btn btn-accent btn-lg">
            Create Free Account →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
