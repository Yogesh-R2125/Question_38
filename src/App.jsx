import React, { useState } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);

  const [data, setData] = useState({
    name: "Sales Data",
    records: "1000",
    metric: "85",
    image: "data:image/jpeg;base64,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",
  });

  const [formData, setFormData] = useState({
    name: "",
    records: "",
    metric: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.records || !formData.metric) {
      alert("Fill required fields");
      return;
    }

    if (isNaN(formData.records) || isNaN(formData.metric)) {
      alert("Enter valid numbers");
      return;
    }

    setData({
      ...formData,
      image: formData.image || "https://via.placeholder.com/80",
    });

    setShowModal(false);

    setFormData({
      name: "",
      records: "",
      metric: "",
      image: "",
    });
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <img src={data.image} alt="" />
          <h2>{data.name}</h2>
        </div>

        <div className="stats">
          <div>
            <p>Total Records</p>
            <h3>{Number(data.records).toLocaleString()}</h3>
          </div>

          <div>
            <p>Key Metric</p>
            <h3>{data.metric}%</h3>
          </div>
        </div>

        <button onClick={() => setShowModal(true)}>
          Add Dataset
        </button>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-box">
            <h3>Dataset Info</h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Dataset Name"
                value={formData.name}
                onChange={handleChange}
              />

              <input
                type="number"
                name="records"
                placeholder="Total Records"
                value={formData.records}
                onChange={handleChange}
              />

              <input
                type="number"
                name="metric"
                placeholder="Key Metric (%)"
                value={formData.metric}
                onChange={handleChange}
              />

              <input
                type="text"
                name="image"
                placeholder="Image URL (optional)"
                value={formData.image}
                onChange={handleChange}
              />

              <div className="actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;