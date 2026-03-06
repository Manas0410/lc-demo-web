import { useEffect, useState, useRef } from 'react';
import './HowItWorks.css';

const steps = [
  {
    id: 1,
    title: 'Plant',
    text: 'Every investment begins with a small step.',
    metrics: null,
  },
  {
    id: 2,
    title: 'Growth',
    text: 'With time and market opportunities, your investment begins to grow.',
    metrics: [
      { label: 'Early Returns', value: '+5.4%' },
      { label: 'Fund Allocation', value: 'Active' },
    ],
  },
  {
    id: 3,
    title: 'Maturity',
    text: 'Long-term patience builds meaningful wealth.',
    metrics: [
      { label: 'Maturity Value', value: 'Compounded' },
      { label: 'Accumulated Growth', value: 'Peak' },
    ],
  },
];

const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const { top, bottom, height } = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress through the section
      if (top < windowHeight * 0.7 && bottom > windowHeight * 0.3) {
        const progress = Math.min(1, Math.max(0, (windowHeight * 0.7 - top) / height));
        
        let newStep = 1;
        if (progress > 0.6) newStep = 3;
        else if (progress > 0.3) newStep = 2;
        
        if (newStep !== activeStep) {
          setActiveStep(newStep);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeStep]);

  return (
    <section id="how-it-works" className="section how-it-works-section" ref={sectionRef}>
      <div className="container">
        <h2 className="text-center mb-12">The Growth Journey</h2>
        
        <div className="interaction-container">
          {/* Tree Visualization Container */}
          <div className="tree-visual-container">
            <div className={`tree-graphic step-${activeStep}`}>
              {/* Abstract tree elements evolving based on activeStep class */}
              <div className="soil"></div>
              
              {/* Seed/roots */}
              <div className="seed"></div>
              <div className="roots"></div>
              
              {/* Trunk */}
              <div className="trunk"></div>
              
              {/* Branches */}
              <div className="tree-branch b-left"></div>
              <div className="tree-branch b-right"></div>
              <div className="tree-branch b-top"></div>
              
              {/* Canopy */}
              <div className="canopy block-1"></div>
              <div className="canopy block-2"></div>
              <div className="canopy block-3"></div>
            </div>
            
            <div className="active-metrics">
              {steps[activeStep - 1].metrics && (
                <div className="metrics-card animate-fade-in glass-panel">
                  {steps[activeStep - 1].metrics?.map((metric, i) => (
                    <div key={i} className="metric-item">
                      <span className="metric-label">{metric.label}</span>
                      <strong className="metric-value">{metric.value}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Stepper Content */}
          <div className="steps-content">
            {steps.map((step) => (
              <div 
                key={step.id} 
                className={`step-item ${activeStep === step.id ? 'active' : ''} ${activeStep > step.id ? 'passed' : ''}`}
                onClick={() => setActiveStep(step.id)}
              >
                <div className="step-indicator">
                  <div className="step-dot"></div>
                  <div className="step-line"></div>
                </div>
                <div className="step-text">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
