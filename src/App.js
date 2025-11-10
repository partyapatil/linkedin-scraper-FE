import React, { useState } from "react";
import axios from "axios";
import ProfileTable from "./components/ProfileTable";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6000";

function App() {
  const [query, setQuery] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
let url=process.env
  const handleScrape = async () => {
    if (!query.trim()) {
      setError("Please enter a search query");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post(`${API_URL}/api/scrape`, { query });
      setProfiles(res.data.data);
      
      if (res.data.data.length === 0) {
        setError("No profiles found. Try a different search query.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to scrape profiles");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCSV = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/scrape/download-csv`, {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'linkedin_profiles.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError("Failed to download CSV");
    }
  };

  const handleDownloadExcel = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/scrape/download-excel", {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'linkedin_profiles.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError("Failed to download Excel file");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 1200, margin: "0 auto" }}>
      <h2>🔍 LinkedIn Profile Scraper</h2>
      
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="e.g., React Developer India, Full Stack Engineer"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleScrape()}
          style={{ 
            padding: 10, 
            width: "70%", 
            fontSize: 14,
            border: "1px solid #ccc",
            borderRadius: 4 
          }}
        />
        <button 
          onClick={handleScrape} 
          disabled={loading}
          style={{ 
            marginLeft: 10, 
            padding: 10, 
            fontSize: 14,
            cursor: loading ? "not-allowed" : "pointer",
            backgroundColor: loading ? "#ccc" : "#0077b5",
            color: "white",
            border: "none",
            borderRadius: 4
          }}
        >
          {loading ? "⏳ Scraping..." : "🚀 Search"}
        </button>
        
        {profiles.length > 0 && (
          <>
            <button 
              onClick={handleDownloadCSV}
              style={{ 
                marginLeft: 10, 
                padding: 10, 
                fontSize: 14,
                cursor: "pointer",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: 4
              }}
            >
              📥 Download CSV
            </button>
            
            <button 
              onClick={handleDownloadExcel}
              style={{ 
                marginLeft: 10, 
                padding: 10, 
                fontSize: 14,
                cursor: "pointer",
                backgroundColor: "#17a2b8",
                color: "white",
                border: "none",
                borderRadius: 4
              }}
            >
              📊 Download Excel
            </button>
          </>
        )}
      </div>

      {error && (
        <div style={{ 
          padding: 10, 
          backgroundColor: "#f8d7da", 
          color: "#721c24",
          borderRadius: 4,
          marginBottom: 10
        }}>
          {error}
        </div>
      )}

      <ProfileTable profiles={profiles} />
    </div>
  );
}

export default App;
