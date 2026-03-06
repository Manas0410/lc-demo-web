import './App.css';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import FundExplorer from './components/FundExplorer';
import FeaturesSection from './components/FeaturesSection';
import DashboardTeaser from './components/DashboardTeaser';
import TrustSection from './components/TrustSection';

function App() {
  return (
    <div className="app-container">
      {/* Navigation (Simplified) */}
      <nav className="nav-container">
        <div className="container nav-inner">
          <div className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 22H22L12 2Z" fill="var(--color-brand-green)"/>
            </svg>
            <span>RYZE</span>
          </div>
          <div className="nav-links">
            <a href="#how-it-works">Growth</a>
            <a href="#funds">Seasons</a>
            <button className="btn btn-primary nav-btn">Start Growing</button>
          </div>
        </div>
      </nav>

      <main>
        <HeroSection />
        <HowItWorks />
        <FundExplorer />
        <FeaturesSection />
        <DashboardTeaser />
        <TrustSection />
      </main>

      <footer className="footer-container">
        <div className="container footer-inner">
          <div className="footer-logo">
            <span>RYZE</span>
            <p className="text-small">Grow wealth naturally.</p>
          </div>
          <p className="text-small">© 2026 RYZE Financial. A premium storytelling platform.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
