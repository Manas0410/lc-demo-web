import { useEffect, useState, useRef } from 'react';
import './TrustSection.css';

const TrustSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const top = sectionRef.current.getBoundingClientRect().top;
        if (top < window.innerHeight && top > -window.innerHeight) {
          setScrollY(window.innerHeight - top);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bgScale = 1 + Math.min(0.2, scrollY * 0.0005);

  return (
    <section className="section trust-section" ref={sectionRef}>
      {/* Mature tree background */}
      <div 
        className="trust-bg-tree" 
        style={{ transform: `scale(${bgScale}) translate(-50%, 10%)` }}
      ></div>
      
      <div className="container relative z-10 text-center">
        <div className="credibility-indicators mb-12">
          <div className="indicator">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <span>Professionally Managed</span>
          </div>
          <div className="indicator">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span>Transparent Structure</span>
          </div>
          <div className="indicator">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>Long-term Discipline</span>
          </div>
        </div>

        <div className="final-cta-content glass-panel">
          <h2 className="mb-6">
            The best time to plant a tree was yesterday. <br />
            <span className="text-highlight">The next best time is today.</span>
          </h2>
          <button className="btn btn-primary cta-large mt-4">Start Growing</button>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
