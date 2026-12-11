import axios from "axios";

const http = axios.create({ baseURL: "http://localhost:3001" });

// Eventos
export const getEvents = (q = "") =>
  http.get("/events", { params: q ? { q } : {} }).then((r) => r.data);
export const getEvent = (id) => http.get(`/events/${id}`).then((r) => r.data);
export const createEvent = (data) => http.post("/events", data).then((r) => r.data);
export const updateEvent = (id, data) => http.put(`/events/${id}`, data).then((r) => r.data);
export const deleteEvent = (id) =>
  http.delete(`/events/${id}`, { params: { _dependent: "enrollments" } });

// Participantes
export const getParticipants = () => http.get("/participants").then((r) => r.data);
export const createParticipant = (data) => http.post("/participants", data).then((r) => r.data);

// Inscripciones
export const getEnrollments = (eventId) =>
  http.get("/enrollments", { params: { eventId, _expand: "participant" } }).then((r) => r.data);
export const enrollParticipant = (eventId, participantId) =>
  http.post("/enrollments", { eventId: Number(eventId), participantId: Number(participantId) }).then((r) => r.data);
