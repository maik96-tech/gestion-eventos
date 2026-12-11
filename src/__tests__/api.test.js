import { __http } from "axios";
import { getEvents, deleteEvent, enrollParticipant } from "../services/api";

jest.mock("axios", () => {
  const http = { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() };
  return { __esModule: true, default: { create: () => http }, __http: http };
});

describe("servicio API", () => {
  test("getEvents envía el término de búsqueda", async () => {
    __http.get.mockResolvedValue({ data: [{ id: 1 }] });
    const result = await getEvents("react");
    expect(__http.get).toHaveBeenCalledWith("/events", { params: { q: "react" } });
    expect(result).toEqual([{ id: 1 }]);
  });

  test("deleteEvent elimina también las inscripciones", async () => {
    __http.delete.mockResolvedValue({});
    await deleteEvent(5);
    expect(__http.delete).toHaveBeenCalledWith("/events/5", { params: { _dependent: "enrollments" } });
  });

  test("enrollParticipant envía ids numéricos", async () => {
    __http.post.mockResolvedValue({ data: {} });
    await enrollParticipant("2", "3");
    expect(__http.post).toHaveBeenCalledWith("/enrollments", { eventId: 2, participantId: 3 });
  });
});
