import { useState } from 'react';
import './FundExplorer.css';

type Season = 'spring' | 'summer' | 'autumn';
type Timeframe = '1Y' | '3Y' | '5Y';

interface Fund {
  id: string;
  name: string;
  season: Season;
  returns: Record<Timeframe, string>;
  description: string;
}

const funds: Fund[] = [
  {
    id: 'f1',
    name: 'RYZE Stability Fund',
    season: 'summer',
    returns: { '1Y': '+8.4%', '3Y': '+28.1%', '5Y': '+54.2%' },
    description: 'Steady growth in favorable market conditions. Focus on large-cap equity.'
  },
  {
    id: 'f2',
    name: 'RYZE Recovery Fund',
    season: 'spring',
    returns: { '1Y': '+12.1%', '3Y': '+34.5%', '5Y': '+61.8%' },
    description: 'Capitalizes on fresh market opportunities following corrections.'
  },
  {
    id: 'f3',
    name: 'RYZE Protection Fund',
    season: 'autumn',
    returns: { '1Y': '+5.2%', '3Y': '+18.4%', '5Y': '+32.1%' },
    description: 'Preserves capital when markets slow down. High debt allocation.'
  }
];

const FundExplorer: React.FC = () => {
  const [activeFund, setActiveFund] = useState<Fund>(funds[0]);
  const [timeframe, setTimeframe] = useState<Timeframe>('3Y');

  return (
    <section id="funds" className={`section fund-explorer-section season-${activeFund.season}`}>
      {/* Background Environment SVGs for seasons */}
      <div className="season-background">
        {activeFund.season === 'summer' && (
          <div className="bg-elements summer-elements animate-fade-in">
            <div className="bg-tree"></div>
            <div className="bg-breeze"></div>
          </div>
        )}
        {activeFund.season === 'autumn' && (
          <div className="bg-elements autumn-elements animate-fade-in">
            <div className="bg-tree autumn-tree"></div>
            <div className="falling-leaves">
              {[...Array(8)].map((_, i) => <div key={i} className="fall-leaf"></div>)}
            </div>
          </div>
        )}
        {activeFund.season === 'spring' && (
          <div className="bg-elements spring-elements animate-fade-in">
            <div className="bg-tree spring-tree"></div>
            <div className="fresh-leaves"></div>
          </div>
        )}
      </div>

      <div className="container relative z-10">
        <div className="text-center mb-12 header-content">
          <h2>Market Seasons</h2>
          <p>Investment conditions change, just like the seasons. <br />Our funds are designed to navigate them all.</p>
        </div>

        <div className="funds-layout">
          <div className="fund-selector glass-panel">
            {funds.map(fund => (
              <div 
                key={fund.id}
                className={`fund-tab ${activeFund.id === fund.id ? 'active' : ''}`}
                onClick={() => setActiveFund(fund)}
              >
                <h3>{fund.name}</h3>
                <span className={`season-badge badge-${fund.season}`}>
                  {fund.season.charAt(0).toUpperCase() + fund.season.slice(1)} Performance
                </span>
              </div>
            ))}
          </div>

          <div className="fund-details glass-panel">
            <div className="fund-header">
              <div>
                <h3 className="mb-2">{activeFund.name}</h3>
                <p className="text-small">{activeFund.description}</p>
              </div>
              
              <div className="time-filters">
                {(['1Y', '3Y', '5Y'] as Timeframe[]).map(tf => (
                  <button 
                    key={tf} 
                    className={`filter-btn ${timeframe === tf ? 'active' : ''}`}
                    onClick={() => setTimeframe(tf)}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="performance-chart-container">
              <div className="returns-display animate-fade-in">
                <span className="returns-value">{activeFund.returns[timeframe]}</span>
                <span className="returns-label">Returns ({timeframe})</span>
              </div>
              
              {/* Abstract Chart Representation */}
              <div className="abstract-chart">
                <svg viewBox="0 0 400 150" className="chart-svg" preserveAspectRatio="none">
                  {activeFund.season === 'summer' && (
                    <path d="M0,150 L0,100 C50,90 100,50 150,60 C200,70 250,20 300,30 C350,40 400,10 400,150 Z" 
                          fill="var(--color-brand-green)" opacity="0.15" />
                  )}
                  {activeFund.season === 'spring' && (
                    <path d="M0,150 L0,120 C80,110 120,40 200,60 C280,80 320,20 400,10 L400,150 Z" 
                          fill="var(--color-brand-green-light)" opacity="0.2" />
                  )}
                  {activeFund.season === 'autumn' && (
                    <path d="M0,150 L0,80 C60,90 120,100 180,80 C240,60 300,90 400,70 L400,150 Z" 
                          fill="#d4a373" opacity="0.15" />
                  )}
                  
                  {/* Line stroke */}
                  {activeFund.season === 'summer' && (
                    <path d="M0,100 C50,90 100,50 150,60 C200,70 250,20 300,30 C350,40 400,10" 
                          fill="none" stroke="var(--color-brand-green)" strokeWidth="3" className="chart-line" />
                  )}
                  {activeFund.season === 'spring' && (
                    <path d="M0,120 C80,110 120,40 200,60 C280,80 320,20 400,10" 
                          fill="none" stroke="var(--color-brand-green-light)" strokeWidth="3" className="chart-line" />
                  )}
                  {activeFund.season === 'autumn' && (
                    <path d="M0,80 C60,90 120,100 180,80 C240,60 300,90 400,70" 
                          fill="none" stroke="#d4a373" strokeWidth="3" className="chart-line" />
                  )}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FundExplorer;
