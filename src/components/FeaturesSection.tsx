import './FeaturesSection.css';

const FeaturesSection: React.FC = () => {
  return (
    <section className="section features-section">
      <div className="container">
        <div className="features-grid">
          {/* Card 1 */}
          <div className="feature-card glass-panel flex flex-col items-center text-center">
            <div className="feature-icon-wrapper mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
            </div>
            <h3 className="mb-4">Long-term Growth Potential</h3>
            <p className="text-small">
              Market-linked investments managed by experts to help your wealth compound over time.
            </p>
          </div>

          {/* Card 2 */}
          <div className="feature-card glass-panel flex flex-col items-center text-center">
            <div className="feature-icon-wrapper mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3 className="mb-4">Built-in Financial Protection</h3>
            <p className="text-small">
              Secure your family's future with robust financial cover ensuring peace of mind.
            </p>
          </div>

          {/* Card 3 */}
          <div className="feature-card glass-panel flex flex-col items-center text-center">
            <div className="feature-icon-wrapper mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h3 className="mb-4">Flexible Investment Choices</h3>
            <p className="text-small">
              Adjust your allocations according to your changing life goals and market conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
