import React, { useState, useEffect } from "react";
import "./MainLayout.css";
import AddDevicePopup from "../components/AddDevicePopUp";
import EditDevicePopup from "../components/EditDevicePopUp";
import DeleteDevicePopup from "../components/DeleteDevicePopUp";
import { getDevices, addDevice, updateDevice, deleteDevice } from "../api/api.js";

function Dashboard() {
  const [devices, setDevices] = useState([]);
  const [popup, setPopup] = useState({ type: null, device: null });

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    try {
      const data = await getDevices();
      setDevices(data);
    } catch (error) {
      console.error("Error fetching devices:", error);
    }
  };

  const handleAddDevice = async (newDevice) => {
    try {
      await addDevice(newDevice);
      closePopup();
      fetchDevices();
    } catch (error) {
      console.error("Error adding device:", error);
    }
  };

  const handleEditDevice = async (updatedDevice) => {
    try {
      await updateDevice(popup.device.id, updatedDevice);
      closePopup();
      fetchDevices();
    } catch (error) {
      console.error("Error updating device:", error);
    }
  };

  const handleDeleteDevice = async () => {
    try {
      await deleteDevice(popup.device.id);
      closePopup();
      fetchDevices();
    } catch (error) {
      console.error("Error deleting device:", error);
    }
  };

  const openPopup = (type, device = null) => {
    setPopup({ type, device });
  };

  const closePopup = () => {
    setPopup({ type: null, device: null });
  };

  return (
    <div className="main-content">
      {/* Popups */}
      {popup.type === "add" && (
        <AddDevicePopup onClose={closePopup} onSave={handleAddDevice} />
      )}
      {popup.type === "edit" && (
        <EditDevicePopup device={popup.device} onClose={closePopup} onSave={handleEditDevice} />
      )}
      {popup.type === "delete" && (
        <DeleteDevicePopup device={popup.device} onClose={closePopup} onConfirm={handleDeleteDevice} />
      )}

      {/* Header */}
      <h1 className="dashboard-greeting">Hi there,</h1>
      <h2 className="dashboard-welcome">Welcome to Dashboard</h2>
      <p className="devices">Devices:</p>

      {/* Table */}
      <div className="table-container">
        <table className="styled-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {devices.length > 0 ? (
              devices.map((device, index) => (
                <tr key={device.id}>
                  <td>{String(index + 1).padStart(2, "0")}</td>
                  <td>{device.name}</td>
                  <td>{device.type}</td>
                  <td>{device.status}</td>
                  <td>{new Date(device.lastUpdated).toLocaleString()}</td>
                  <td>
                    <button className="btn delete" onClick={() => openPopup("delete", device)}>🗑️</button>
                    <button className="btn edit" onClick={() => openPopup("edit", device)}>✏️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No devices found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Add Device Button */}
        <button className="add-button" onClick={() => openPopup("add")}>
          Add Device
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
