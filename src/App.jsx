import { useState, useEffect } from 'react';
import { courses } from './data/courses';
import CourseList from './components/CourseList';
import QuoteDisplay from './components/QuoteDisplay';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCourses, setFilteredCourses] = useState(courses);

  useEffect(() => {
    const filtered = courses.filter(course =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm]);

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        background: 'radial-gradient(circle at top, #a5b4fc 0, #4f46e5 40%, #312e81 100%)',
        padding: '2.5rem 0',
        fontFamily: 'system-ui, sans-serif',
        display: 'flex',
        justifyContent: 'center'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '980px',
          margin: '0 1.5rem'
        }}
      >
        {/* HERO */}
        <header style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h1
            style={{
              fontSize: '2.6rem',
              color: '#f9fafb',
              marginBottom: '0.5rem',
              textShadow: '0 8px 24px rgba(15,23,42,0.4)',
              letterSpacing: '0.05em'
            }}
          >
            Course Finder
          </h1>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'rgba(226,232,240,0.95)',
              margin: 0
            }}
          >
            Search and filter curated courses with a touch of inspiration.
          </p>
        </header>

        {/* CONTROLS CARD */}
        <section
          style={{
            background: 'rgba(15,23,42,0.06)',
            borderRadius: '22px',
            padding: '1.7rem 1.8rem',
            marginBottom: '2rem',
            boxShadow: '0 18px 40px rgba(15,23,42,0.35)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(148,163,184,0.5)'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <input
              type="text"
              placeholder="Search courses by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                maxWidth: '640px',
                padding: '0.9rem 1.3rem',
                fontSize: '1.05rem',
                border: '1px solid #cbd5f5',
                borderRadius: '999px',
                outline: 'none',
                transition: 'all 0.25s ease',
                boxShadow: '0 10px 30px rgba(15,23,42,0.25)',
                background: 'rgba(248,250,252,0.98)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6366f1';
                e.target.style.boxShadow = '0 14px 40px rgba(79,70,229,0.5)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#cbd5f5';
                e.target.style.boxShadow = '0 10px 30px rgba(15,23,42,0.25)';
              }}
            />
          </div>

          {/* QUICK FILTER CHIPS */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              justifyContent: 'center',
              marginTop: '0.5rem'
            }}
          >
            {['All', 'Frontend', 'Backend', 'AI', 'Design', 'Fullstack'].map((tag) => {
              const active =
                (tag === 'All' && searchTerm === '') ||
                searchTerm.toLowerCase() === tag.toLowerCase();

              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSearchTerm(tag === 'All' ? '' : tag)}
                  style={{
                    padding: '0.35rem 0.9rem',
                    borderRadius: '999px',
                    border: active
                      ? '1px solid rgba(249,250,251,0.95)'
                      : '1px solid rgba(148,163,184,0.6)',
                    background: active
                      ? 'linear-gradient(135deg, #6366f1, #a855f7)'
                      : 'rgba(15,23,42,0.04)',
                    color: active ? '#f9fafb' : '#e5e7eb',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </section>

        {/* QUOTE + COURSES */}
        <QuoteDisplay />
        <CourseList courses={filteredCourses} />
      </div>
    </div>
  );
}

export default App;
