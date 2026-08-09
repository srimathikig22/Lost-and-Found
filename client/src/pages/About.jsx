import { useNavigate } from "react-router-dom";
import "./About.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* Header */}
      <section className="about-hero">
        <h1>About Lost & Found</h1>
        <p>
          Connecting people with their lost belongings, one report at a time.
        </p>
      </section>

      {/* Mission */}
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          Losing something important — a phone, a wallet, jewellery, or even a
          set of keys — can be stressful. Our platform makes it simple to report
          lost items, browse found items, and connect the right people together,
          so more belongings find their way back home.
        </p>
      </section>

      {/* How it works */}
      <section className="about-section">
        <h2>How It Works</h2>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Report</h3>
            <p>
              Lost something? Or found something? Report it in minutes with a
              photo, description, and location.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Browse & Search</h3>
            <p>
              Search through lost and found listings using keywords, category,
              or location filters.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Claim</h3>
            <p>
              Found your item in the listings? Submit a claim with proof of
              ownership to verify it's really yours.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">4</div>
            <h3>Reunite</h3>
            <p>
              Once your claim is approved, connect with the finder and get your
              belongings back safely.
            </p>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="about-section">
        <h2>Why Use Our Platform</h2>

        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🔒</span>
            <h3>Secure Verification</h3>
            <p>
              Every claim requires proof of ownership before items are handed
              over, keeping the process safe and fair.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">🔍</span>
            <h3>Smart Search</h3>
            <p>
              Quickly filter through listings by category, location, or keyword
              to find what you're looking for.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">📱</span>
            <h3>Easy Reporting</h3>
            <p>
              Report a lost or found item in just a few clicks, complete with
              photos and details.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">🤝</span>
            <h3>Community Driven</h3>
            <p>
              Built on the goodwill of people helping people reconnect with
              their belongings.
            </p>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="about-cta">
        <h2>Ready to Get Started?</h2>
        <p>Report a lost item or browse what others have found.</p>

        <div className="cta-buttons">
          <button onClick={() => navigate("/ReportLost")}>
            Report Lost Item
          </button>
          <button onClick={() => navigate("/FoundItems")}>
            Browse Found Items
          </button>
        </div>
      </section>
    </div>
  );
}

export default About;
