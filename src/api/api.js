import axios from "axios";

const API_BASE_DEVICES = "http://localhost:5022/api/devices"; // Devices API
const API_BASE_HISTORY = "http://localhost:5022/api/devicehistory"; // History API

const devicesApi = axios.create({
  baseURL: API_BASE_DEVICES,
  headers: {
    "Content-Type": "application/json",
  },
});

const historyApi = axios.create({
  baseURL: API_BASE_HISTORY,
  headers: {
    "Content-Type": "application/json",
  },
});

// Devices API
export async function getDevices() {
  const response = await devicesApi.get("");
  return response.data;
}

export async function addDevice(device) {
  const response = await devicesApi.post("", device);
  return response.data;
}

export async function updateDevice(id, device) {
  const response = await devicesApi.put(`/${id}`, device);
  return response.data;
}

export async function deleteDevice(id) {
  await devicesApi.delete(`/${id}`);
  return true;
}

// Device History API
export async function getDeviceHistory() {
  const response = await historyApi.get("");
  return response.data;
}
