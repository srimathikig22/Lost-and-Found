import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="dh-home">
      {/* HERO */}
      <section className="dh-hero">
        <div className="dh-hero-text">
          <span className="dh-eyebrow">Lost & Found Platform</span>
          <h1>
            Help reunite people
            <br />
            with what they've lost.
          </h1>
          <p className="dh-lede">
            Report lost and found items, browse listings, and reclaim what's
            yours through a verified claims process — no item changes hands
            without proof.
          </p>
          <div className="dh-actions">
            <button
              className="dh-btn-primary"
              onClick={() => navigate("/ReportLost")}
            >
              Report Lost Item
            </button>
            <button
              className="dh-btn-ghost"
              onClick={() => navigate("/ReportFound")}
            >
              Report Found Item
            </button>
          </div>
        </div>

        <div className="dh-hero-visual">
          <div className="dh-card dh-card-1">
            <span className="dh-badge lost">Lost</span>
            <div className="dh-card-img"></div>
            <h4>Gold Chain</h4>
            <p>TCR Road</p>
          </div>
          <div className="dh-card dh-card-2">
            <span className="dh-badge found">Found</span>
            <div className="dh-card-img"></div>
            <h4>Bunch of Keys</h4>
            <p>Udangudi Bus Stand</p>
          </div>
          <div className="dh-card dh-card-3">
            <span className="dh-badge lost">Lost</span>
            <div className="dh-card-img"></div>
            <h4>Realme Phone</h4>
            <p>Tiruchendur</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="dh-how">
        <span className="dh-eyebrow dh-center">How it works</span>
        <h2 className="dh-how-title">From reported to reunited.</h2>

        <div className="dh-steps">
          <div className="dh-step">
            <span className="dh-step-n">01</span>
            <h3>Report</h3>
            <p>Add a photo, description, and location — takes two minutes.</p>
          </div>
          <div className="dh-step">
            <span className="dh-step-n">02</span>
            <h3>Search</h3>
            <p>Browse listings, filter by category or location.</p>
          </div>
          <div className="dh-step">
            <span className="dh-step-n">03</span>
            <h3>Claim</h3>
            <p>Answer the finder's claim question to verify ownership.</p>
          </div>
          <div className="dh-step">
            <span className="dh-step-n">04</span>
            <h3>Reunite</h3>
            <p>Approved claims unlock contact details for pickup.</p>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="dh-trust">
        <div className="dh-trust-grid">
          <div className="dh-trust-card">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M12 3 5 6v6c0 5 3.2 8.2 7 9 3.8-.8 7-4 7-9V6z" />
              <path
                d="M9 12l2 2 4-4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3>Verified claims</h3>
            <p>
              Every found item ships with a claim question only the real owner
              can answer.
            </p>
          </div>
          <div className="dh-trust-card">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="8.5" cy="9" r="3" />
              <circle cx="16" cy="9.5" r="2.6" />
              <path
                d="M3 20c0-3 2.4-5.2 5.5-5.2S14 17 14 20"
                strokeLinecap="round"
              />
              <path d="M14.5 20c0-2.6 2-4.6 4.5-4.6" strokeLinecap="round" />
            </svg>
            <h3>Reviewed by people</h3>
            <p>Finders read every claim themselves and decide who to trust.</p>
          </div>
          <div className="dh-trust-card">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            <h3>Local-first</h3>
            <p>
              Filter by where something was lost or found, not just what it is.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="dh-cta">
        <h2>Lost something? Found something?</h2>
        <p>Start a report and let the platform do the matching.</p>
        <div className="dh-actions dh-center-actions">
          <button
            className="dh-btn-primary"
            onClick={() => navigate("/ReportLost")}
          >
            Report Lost Item
          </button>
          <button
            className="dh-btn-ghost"
            onClick={() => navigate("/FoundItems")}
          >
            Browse Found Items
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
