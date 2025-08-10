import React, { useEffect, useState } from "react";
import { getDeviceHistory } from "../api/api"; // Import the new API function

function DeviceHistory() {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [filtersVisible, setFiltersVisible] = useState(false);

  // Filter inputs state
  const [filterName, setFilterName] = useState("");
  const [filterEventType, setFilterEventType] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getDeviceHistory();
      setHistory(data);
      setFilteredHistory(data);
    } catch (error) {
      console.error("Error fetching device history:", error);
    }
  };

  const applyFilters = () => {
    let filtered = history;

    if (filterName.trim() !== "") {
      filtered = filtered.filter((record) =>
        record.name.toLowerCase().includes(filterName.toLowerCase())
      );
    }

    if (filterEventType.trim() !== "") {
      filtered = filtered.filter(
        (record) => record.eventType.toLowerCase() === filterEventType.toLowerCase()
      );
    }

    setFilteredHistory(filtered);
  };

  const resetFilters = () => {
    setFilterName("");
    setFilterEventType("");
    setFilteredHistory(history);
  };

  return (
    <div className="main-content">
      <h1>Device History</h1>

      <div className="filter-bar">
        <button
          className="filter-btn"
          onClick={() => setFiltersVisible(!filtersVisible)}
        >
          {filtersVisible ? "Hide Filters" : "Show Filters"}
        </button>
        <button className="filter-btn" onClick={resetFilters}>
          Reset
        </button>
      </div>

      {filtersVisible && (
        <div
          className="filter-inputs"
          style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}
        >
          <input
            type="text"
            placeholder="Filter by Name"
            value={filterName}
            onChange={(e) => setFilterName(e.target.value)}
          />
          <select
            value={filterEventType}
            onChange={(e) => setFilterEventType(e.target.value)}
          >
            <option value="">All Event Types</option>
            <option value="Created">Created</option>
            <option value="Updated">Updated</option>
            <option value="Deleted">Deleted</option>
          </select>
          <button onClick={applyFilters}>Apply</button>
        </div>
      )}

      <div className="table-container">
        <table className="styled-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Type</th>
              <th>Event Type</th>
              <th>Status Change</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.length > 0 ? (
              filteredHistory.map((record, index) => (
                <tr key={record.id}>
                  <td>{String(index + 1).padStart(2, "0")}</td>
                  <td>{record.name}</td>
                  <td>{record.type}</td>
                  <td>{record.eventType}</td>
                  <td>{record.statusChange}</td>
                  <td>{new Date(record.time).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>No history available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DeviceHistory;
