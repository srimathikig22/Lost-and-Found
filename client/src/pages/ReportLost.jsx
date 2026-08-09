import { useState } from "react";
import API from "../services/api";
import "./ReportLost.css";

function ReportLost() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [dateFound, setDateFound] = useState(
    new Date().toISOString().split("T")[0],
  );
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("location", location);
      formData.append("image", image);

      const res = await API.post("/lost-items", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message);

      setTitle("");
      setDescription("");
      setCategory("");
      setLocation("");
      setImage(null);
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="lost-page-report">
      <div className="lost-card">
        <h1>Report Lost Item</h1>

        <form onSubmit={submitHandler}>
          <div className="form-grid">
            <div className="form-group">
              <label>Lost Item Name</label>
              <input
                type="text"
                placeholder="Laptop / Phone"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                placeholder="What does it look like?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Upload Image</label>
              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                placeholder="City, Country"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                <option>Electronics</option>
                <option>Mobile</option>
                <option>Laptop</option>
                <option>Wallet</option>
                <option>ID Card</option>
                <option>Keys</option>
                <option>Jewellery</option>
                <option>Bag</option>
                <option>Documents</option>
                <option>Others</option>
              </select>
            </div>
            <div className="form-group">
              <label>Found Date</label>

              <input
                type="date"
                value={dateFound}
                onChange={(e) => setDateFound(e.target.value)}
                required
              />
            </div>
          </div>

          <button className="submit-btn">Submit Lost Item</button>
        </form>
      </div>
    </div>
  );
}

export default ReportLost;
