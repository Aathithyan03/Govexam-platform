import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ExamCard from '../../components/candidate/ExamCard';
import { Pagination, PageLoader, EmptyState } from '../../components/common';
import { examService, categoryService } from '../../services';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const STATUSES = ['', 'OPEN', 'UPCOMING', 'CLOSED', 'RESULT_DECLARED'];

const ExamList = () => {
  const { isAuthenticated } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [exams, setExams] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const [keyword, setKeyword]     = useState(searchParams.get('keyword') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [status, setStatus]       = useState(searchParams.get('status') || '');
  const [searchInput, setSearchInput] = useState(keyword);

  useEffect(() => {
    categoryService.getActive().then(r => setCategories(r.data || [])).catch(() => {});
  }, []);

  const fetchExams = useCallback(async (pg = 0) => {
    setLoading(true);
    try {
      const params = { page: pg, size: 12 };
      if (keyword)    params.keyword    = keyword;
      if (categoryId) params.categoryId = categoryId;
      if (status)     params.status     = status;

      const svc = isAuthenticated() ? examService.getAll : examService.getPublic;
      const res = await svc(params);
      const data = res.data;
      setExams(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
      setPage(pg);
    } catch {
      setExams([]);
    } finally {
      setLoading(false);
    }
  }, [keyword, categoryId, status, isAuthenticated]);

  useEffect(() => { fetchExams(0); }, [keyword, categoryId, status]);

  const handleSearch = (e) => {
    e.preventDefault();
    setKeyword(searchInput);
  };

  const clearFilters = () => {
    setKeyword(''); setSearchInput(''); setCategoryId(''); setStatus('');
    setSearchParams({});
  };

  const activeFilters = [keyword, categoryId, status].filter(Boolean).length;

  return (
    <div className="app-shell">
      <Navbar />
      <div style={{ background: 'var(--navy-900)', padding: '28px 24px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h1 style={{ color: 'var(--white)', fontSize: 26, fontWeight: 700, marginBottom: 4 }}>
            Government Exam Notifications
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 20 }}>
            {totalElements > 0 ? `${totalElements.toLocaleString()} exams found` : 'Browse and apply for government jobs'}
          </p>

          {/* Search + Filter Bar */}
          <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 'var(--radius-lg)', padding: '14px 16px', display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 0 }}>
            <form onSubmit={handleSearch} style={{ flex: 1, minWidth: 200, display: 'flex', gap: 8 }}>
              <div className="search-input-wrap" style={{ flex: 1 }}>
                <FiSearch className="search-icon" />
                <input
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  placeholder="Search by exam name, organization, post..."
                  style={{ background: 'var(--white)' }}
                />
              </div>
              <button type="submit" className="btn btn-accent" style={{ flexShrink: 0 }}>Search</button>
            </form>
            <select className="filter-select" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select className="filter-select" value={status} onChange={e => setStatus(e.target.value)}>
              <option value="">All Statuses</option>
              {STATUSES.filter(Boolean).map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
            </select>
            {activeFilters > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters} style={{ color: 'var(--gray-300)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <FiX /> Clear ({activeFilters})
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="page-content" style={{ paddingTop: 24 }}>
        {loading ? (
          <PageLoader />
        ) : exams.length === 0 ? (
          <EmptyState icon="🔍" title="No exams found"
            description="Try adjusting your search terms or filters."
            action={activeFilters > 0 && <button className="btn btn-outline" onClick={clearFilters}>Clear Filters</button>}
          />
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {exams.map(exam => (
                <ExamCard key={exam.id} exam={exam} onSaveToggle={() => fetchExams(page)} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={(p) => fetchExams(p)} />
          </>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ExamList;
