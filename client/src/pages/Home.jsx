import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="board-home">
      {/* HERO */}
      <section className="bh-hero">
        <span className="bh-eyebrow">Community Notice Board</span>
        <h1>
          Find what's missing.
          <br />
          Return what isn't yours.
        </h1>
        <p className="bh-lede">
          Every lost and found report, pinned in one place — searchable,
          verifiable, and easy to act on.
        </p>

        <div className="bh-hero-actions">
          <button
            className="bh-btn-primary"
            onClick={() => navigate("/ReportLost")}
          >
            Report a lost item
          </button>
          <button
            className="bh-btn-ghost"
            onClick={() => navigate("/FoundItems")}
          >
            Browse found items
          </button>
        </div>

        {/* PINNED NOTICE CARDS */}
        <div className="bh-board">
          <div className="bh-note bh-note-1">
            <span className="bh-pin"></span>
            <span className="bh-tape"></span>
            <span className="bh-note-tag lost">LOST</span>
            <h4>Gold Chain</h4>
            <p>Last seen near TCR Road</p>
          </div>

          <div className="bh-note bh-note-2">
            <span className="bh-pin"></span>
            <span className="bh-tape"></span>
            <span className="bh-note-tag found">FOUND</span>
            <h4>Bunch of Keys</h4>
            <p>Near Udangudi bus stand</p>
          </div>

          <div className="bh-note bh-note-3">
            <span className="bh-pin"></span>
            <span className="bh-tape"></span>
            <span className="bh-note-tag lost">LOST</span>
            <h4>Realme Phone</h4>
            <p>Tiruchendur bus stand</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bh-how">
        <span className="bh-eyebrow bh-center">How it works</span>
        <div className="bh-steps">
          <div className="bh-step">
            <span className="bh-step-n">01</span>
            <h3>Pin a report</h3>
            <p>Add a photo, description, and location — takes two minutes.</p>
          </div>
          <div className="bh-step">
            <span className="bh-step-n">02</span>
            <h3>Search the board</h3>
            <p>Browse or filter listings by category and location.</p>
          </div>
          <div className="bh-step">
            <span className="bh-step-n">03</span>
            <h3>Prove it's yours</h3>
            <p>Answer the finder's claim question to verify ownership.</p>
          </div>
          <div className="bh-step">
            <span className="bh-step-n">04</span>
            <h3>Reunite</h3>
            <p>Approved claims unlock contact details to arrange pickup.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bh-cta">
        <h2>Something missing? Something found?</h2>
        <p>Pin your report and let the board do the rest.</p>
        <div className="bh-hero-actions bh-center-actions">
          <button
            className="bh-btn-primary"
            onClick={() => navigate("/ReportLost")}
          >
            Report lost item
          </button>
          <button
            className="bh-btn-ghost"
            onClick={() => navigate("/ReportFound")}
          >
            Report found item
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
