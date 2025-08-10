import React, { useState } from "react";
import "./Popup.css";

const EditDevicePopup = ({ device, onClose, onSave }) => {
  const [name, setName] = useState(device.name);
  const [type, setType] = useState(device.type);
  const [status, setStatus] = useState(device.status);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave({ ...device, name, type, status, lastUpdated: new Date().toISOString() });
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2>Edit Device</h2>
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

          <label>Type</label>
          <input type="text" value={type} onChange={(e) => setType(e.target.value)} required />

          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Online</option>
            <option>Offline</option>
            <option>Maintenance</option>
          </select>

          <div className="popup-buttons">
            <button className="popup-buttons-addandsave" type="submit">Save</button>
            <button className="popup-buttons-cancel" type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDevicePopup;
