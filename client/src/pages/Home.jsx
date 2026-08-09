import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <div className="overlay">
          <h1>Help Reunite Items With Their Owners</h1>
          <p>
            Report lost and found items quickly and help people recover their
            belongings.
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate("/ReportLost")}>
              Report Lost Item
            </button>
            <button onClick={() => navigate("/ReportFound")}>
              Report Found Item
            </button>
          </div>
        </div>
      </section>

      <section className="services">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Lost Items</h3>
            <p>Report your lost belongings.</p>
          </div>
          <div className="card">
            <h3>Found Items</h3>
            <p>Help others by reporting found items.</p>
          </div>
          <div className="card">
            <h3>Smart Search</h3>
            <p>Search items easily with filters.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
