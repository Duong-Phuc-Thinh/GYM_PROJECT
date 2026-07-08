import apiClient from "./apiClient";

export function getTrainers(params = {}) {
  return apiClient.get("/trainers", { params });
}

export function getTrainer(id) {
  return apiClient.get(`/trainers/${id}`);
}

export function createTrainer(payload) {
  return apiClient.post("/trainers", payload);
}

export function updateTrainer(id, payload) {
  return apiClient.put(`/trainers/${id}`, payload);
}

export function updateTrainerStatus(id, status) {
  return apiClient.patch(`/trainers/${id}/status`, { status });
}
