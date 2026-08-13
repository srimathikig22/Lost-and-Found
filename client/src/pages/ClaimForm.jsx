import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "./ClaimForm.css";

function ClaimForm() {
  const { id } = useParams(); // this is the foundItem id
  const navigate = useNavigate();

  const [foundItem, setFoundItem] = useState(null);
  const [myLostItems, setMyLostItems] = useState([]);
  const [selectedLostItem, setSelectedLostItem] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      // Get the found item details
      const foundRes = await API.get(`/found-items/${id}`);
      if (foundRes.data.success) {
        setFoundItem(foundRes.data.item);
      }

      // Get my own lost item reports (so I can pick which one matches)
      const lostRes = await API.get("/lost-items/my-reports", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (lostRes.data.success) {
        setMyLostItems(lostRes.data.items);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!selectedLostItem) {
      alert("Please select which of your lost items matches this.");
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/claims",
        {
          foundItem: id,
          lostItem: selectedLostItem,
          message,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      alert(res.data.message);
      navigate("/MyClaims");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading Claim Form...</div>;
  }

  if (!foundItem) {
    return <div className="loading">Item not found</div>;
  }

  return (
    <div className="claimform-page">
      <div className="claimform-card">
        <Link to={`/found-items/${id}`} className="back-link">
          ← Back to Item Details
        </Link>

        <h1>Claim This Item</h1>

        <div className="item-preview">
          <img
            src={
              foundItem.image
                ? `http://https://lost-and-found-6irr.onrender.com/uploads/${foundItem.image}`
                : "https://via.placeholder.com/150?text=No+Image"
            }
            alt={foundItem.title}
          />
          <div>
            <h3>{foundItem.title}</h3>
            <p>{foundItem.location}</p>
          </div>
        </div>

        <div className="claim-hint">
          🔑 <strong>Claim Process:</strong> {foundItem.claimProcess}
        </div>

        {myLostItems.length === 0 ? (
          <div className="no-lost-items">
            <p>
              You haven't reported any lost items yet. You need to report a lost
              item first before you can file a claim.
            </p>
            <button onClick={() => navigate("/ReportLost")}>
              Report a Lost Item
            </button>
          </div>
        ) : (
          <form onSubmit={submitHandler}>
            <div className="form-group">
              <label>Which of your lost items matches this?</label>
              <select
                value={selectedLostItem}
                onChange={(e) => setSelectedLostItem(e.target.value)}
                required
              >
                <option value="">Select your lost item</option>
                {myLostItems.map((lost) => (
                  <option key={lost._id} value={lost._id}>
                    {lost.title} — {lost.location}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Your Message / Proof</label>
              <textarea
                placeholder="Answer the claim process question here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Claim"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ClaimForm;
