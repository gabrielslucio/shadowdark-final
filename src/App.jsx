import "./App.css";

function App() {
  return (
    <div className="page-container">
      <div className="card">
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "1rem",
          }}
        >
          Shadowdark Hub
        </h1>

        <p>
          Manage your Shadowdark campaigns.
        </p>

        <div
          style={{
            marginTop: "2rem",
            display: "flex",
            gap: "1rem",
          }}
        >
          <button className="btn-primary">
            Create Campaign
          </button>

          <button className="btn-secondary">
            Profile
          </button>

          <button className="btn-danger">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;