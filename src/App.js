import React, { useState } from "react";
import axios from "axios";
import ProfileTable from "./components/ProfileTable";

function App() {
  const [query, setQuery] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleScrape = async () => {
    setLoading(true);
    const res = await axios.post("http://localhost:5000/api/scrape", { query });
    setProfiles(res.data.data);
    setLoading(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>LinkedIn Scraper Demo</h2>
      <input
        type="text"
        placeholder="Enter keyword (e.g. React Developer India)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 8, width: "60%" }}
      />
      <button onClick={handleScrape} style={{ marginLeft: 10, padding: 8 }}>
        {loading ? "Scraping..." : "Start Scraping"}
      </button>

      <ProfileTable profiles={profiles} />
    </div>
  );
}

export default App;
