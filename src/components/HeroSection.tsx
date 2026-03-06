import { useEffect, useState } from 'react';
import './HeroSection.css';

const HeroSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax subtle effect for text
  const textTransform = `translateY(${scrollY * 0.2}px)`;
  const opacity = Math.max(0, 1 - scrollY / 600);

  return (
    <section className="hero-section">
      {/* Abstract tree branches growing from edges */}
      <div className="branch branch-top-left"></div>
      <div className="branch branch-top-right"></div>
      <div className="branch branch-bottom-left"></div>
      <div className="branch branch-bottom-right"></div>

      {/* Floating leaves for a living environment */}
      <div className="leaves-container">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`leaf leaf-${i + 1}`}></div>
        ))}
      </div>

      <div className="container hero-container" style={{ transform: textTransform, opacity }}>
        <div className="hero-content animate-fade-in">
          <h1 className="hero-headline">
            Wealth grows slowly.<br />
            <span className="hero-highlight">Just like a tree.</span>
          </h1>
          <p className="hero-subtext">
            A long-term investment experience designed to grow your money steadily 
            while protecting what matters most.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Start Growing</button>
            <button className="btn btn-secondary">Explore the Plan</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
