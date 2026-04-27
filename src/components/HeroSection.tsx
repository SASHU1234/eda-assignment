import { useNavigate } from 'react-router-dom';
import './HeroSection.css';

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section id="hero-section" className="hero-section">
      {/* Absolute Background Covering Photo */}
      <img 
        src="/images/pareto-subject.png" 
        alt="80/20 Pareto Principle Visual Background"
        className="hero-background-covering-photo"
      />
      {/* Subtle overlay to ensure text readability against the photo */}
      <div className="hero-background-overlay"></div>

      {/* Corner Text Descriptions */}
      <div className="hero-corner hero-top-right">
        <button 
          className="hero-arrow-btn"
          onClick={() => navigate('/dashboard')}
          aria-label="Go to Dashboard"
        >
          <span className="hero-arrow-line"></span>
          <span className="hero-arrow-icon">→</span>
        </button>
      </div>

      <div className="hero-corner hero-bottom-right">
        <span className="hero-small-text author-text">BY SASHANTH PRASATH</span>
      </div>

      {/* Central Layered Composition - Front */}
      <div className="hero-center">
        {/* Main Title layered in front of the background image */}
        <h1 className="hero-title" aria-label="Pareto Analysis">
          <span className="hero-title-word">PARETO</span>
          <span className="hero-title-word">ANALYSIS</span>
          <span className="hero-subtitle">CUSTOMER COMPLAINTS</span>
        </h1>
      </div>
    </section>
  );
};
