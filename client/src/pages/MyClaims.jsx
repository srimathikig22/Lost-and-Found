import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./MyClaims.css";

function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/claims/my-claims", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setClaims(res.data.claims);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    if (status === "approved") return "status-approved";
    if (status === "rejected") return "status-rejected";
    return "status-pending";
  };

  if (loading) {
    return <div className="loading">Loading Your Claims...</div>;
  }

  return (
    <div className="myclaims-page">
      <section className="myclaims-header">
        <h1>My Claims</h1>
        <p>Track the status of items you've claimed</p>
      </section>

      <div className="result-count">
        Showing {claims.length} claim{claims.length !== 1 ? "s" : ""}
      </div>

      <div className="claims-list">
        {claims.length === 0 ? (
          <h2 className="empty">You haven't submitted any claims yet</h2>
        ) : (
          claims.map((claim) => (
            <div className="claim-card" key={claim._id}>
              <div className="claim-image">
                <img
                  src={
                    claim.foundItem?.image
                      ? `https://lost-and-found-6irr.onrender.com/uploads/${claim.foundItem.image}`
                      : "https://via.placeholder.com/150?text=No+Image"
                  }
                  alt={claim.foundItem?.title || "Item"}
                />
              </div>

              <div className="claim-content">
                <div className="claim-top">
                  <h2>
                    {claim.foundItem?.title || "Item no longer available"}
                  </h2>
                  <span
                    className={`status-badge ${getStatusClass(claim.status)}`}
                  >
                    {claim.status.charAt(0).toUpperCase() +
                      claim.status.slice(1)}
                  </span>
                </div>

                <p className="claim-location">📍 {claim.foundItem?.location}</p>

                <div className="claim-message">
                  <strong>Your message:</strong>
                  <p>{claim.message}</p>
                </div>

                <p className="claim-date">
                  Submitted on {new Date(claim.createdAt).toLocaleDateString()}
                </p>

                {claim.status === "approved" && (
                  <div className="contact-reveal">
                    <p className="contact-title">
                      ✅ Approved! Contact the finder to arrange pickup:
                    </p>
                    <p className="contact-detail">
                      👤 {claim.foundItem?.user?.name || "Name unavailable"}
                    </p>
                    {claim.foundItem?.user?.email && (
                      <a
                        href={"mailto:" + claim.foundItem.user.email}
                        className="contact-email-btn"
                      >
                        📧 Email {claim.foundItem.user.email}
                      </a>
                    )}
                  </div>
                )}

                {claim.status === "rejected" && (
                  <div className="rejected-note">
                    ❌ This claim was rejected by the finder.
                  </div>
                )}

                {claim.foundItem?._id && (
                  <Link
                    to={`/found-items/${claim.foundItem._id}`}
                    className="view-link"
                  >
                    View Item →
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
export default MyClaims;
