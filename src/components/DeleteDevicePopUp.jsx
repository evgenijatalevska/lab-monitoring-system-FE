import React from "react";
import "./Popup.css";

const DeleteDevicePopup = ({ device, onClose, onConfirm }) => {
  const handleDelete = async () => {
    await onConfirm(device.id);
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2>Confirm Deletion</h2>
        <p>Are you sure you want to delete <strong>{device.name}</strong>?</p>
        <div className="popup-buttons">
          <button className="popup-buttons-delete" onClick={handleDelete}>Yes, Delete</button>
          <button className="popup-buttons-cancel"onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDevicePopup;
