import { useEffect, useState, useRef } from 'react';
import './DashboardTeaser.css';

const DashboardTeaser: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section dashboard-teaser-section" ref={sectionRef}>
      <div className="container relative z-10">
        <div className="teaser-layout">
          <div className="teaser-content">
            <span className="innovation-badge mb-4 display-inline-block">Product Innovation</span>
            <h2 className="mb-6">One Portfolio,<br />One Tree.</h2>
            <p className="mb-8">
              Every investor gets their own personal tree. As your portfolio grows, 
              your tree flourishes. Branches represent your different market funds, 
              giving you a beautiful, calm way to view your long-term progress.
            </p>
            <ul className="innovation-list mb-8">
              <li>Visual portfolio tracking</li>
              <li>Organic branch mapping to specific funds</li>
              <li>Real-time growth reflection</li>
            </ul>
          </div>
          
          <div className={`teaser-visual ${isVisible ? 'animate-in' : ''}`}>
            <div className="dashboard-mockup glass-panel">
              <div className="mockup-header">
                <div>
                  <h4 className="text-small">Your Tree</h4>
                  <h3>Age: 2 years</h3>
                </div>
                <div className="growth-tag">+18% Growth</div>
              </div>
              
              <div className="mockup-body">
                {/* Abstract personal tree */}
                <div className="personal-tree-viz">
                  <div className="pt-trunk"></div>
                  
                  {/* Fund branches */}
                  <div className="pt-branch pt-stability">
                    <div className="leaf-cluster lg"></div>
                    <span className="branch-label">Stability</span>
                  </div>
                  
                  <div className="pt-branch pt-recovery">
                    <div className="leaf-cluster md"></div>
                    <span className="branch-label">Recovery</span>
                  </div>
                  
                  <div className="pt-branch pt-protection">
                    <div className="leaf-cluster sm"></div>
                    <span className="branch-label">Protection</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glow-backdrop"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardTeaser;
