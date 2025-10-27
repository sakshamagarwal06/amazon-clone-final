import React, { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi'; // Minimal up arrow from Feather Icons

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) setVisible(true);
      else setVisible(false);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '56px',
          height: '56px',
          background: '#232F3E', // dark navy like Amazon or #222
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 1000,
          transition: 'background 0.3s, transform 0.2s'
        }}
        aria-label="Scroll to top"
        onMouseOver={e => (e.currentTarget.style.background = '#131921')}
        onMouseOut={e => (e.currentTarget.style.background = '#232F3E')}
      >
        <FiArrowUp size={28} />
      </button>
    )
  );
}
