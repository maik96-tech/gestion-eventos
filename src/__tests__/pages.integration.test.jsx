import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import EventsPage from "../pages/EventsPage";
import EventDetailPage from "../pages/EventDetailPage";
import * as api from "../services/api";

jest.mock("../services/api");

const events = [
  { id: 1, title: "Conferencia de IA", type: "Conferencia", date: "2026-12-18", place: "Auditorio", capacity: 100 },
  { id: 2, title: "Taller de React", type: "Taller", date: "2026-12-20", place: "Lab 3", capacity: 2 },
];

beforeEach(() => jest.resetAllMocks());

describe("EventsPage (integración)", () => {
  const setup = () => render(<MemoryRouter><EventsPage /></MemoryRouter>);

  test("lista los eventos recibidos de la API", async () => {
    api.getEvents.mockResolvedValue(events);
    setup();
    expect(screen.getByText("Cargando eventos...")).toBeInTheDocument();
    expect(await screen.findByText("Conferencia de IA")).toBeInTheDocument();
    expect(screen.getByText("Taller de React")).toBeInTheDocument();
  });

  test("busca eventos al escribir", async () => {
    api.getEvents.mockResolvedValue(events);
    setup();
    await screen.findByText("Conferencia de IA");
    api.getEvents.mockResolvedValue([events[1]]);
    fireEvent.change(screen.getByLabelText("Buscar eventos"), { target: { value: "react" } });
    await waitFor(() => expect(api.getEvents).toHaveBeenLastCalledWith("react"));
    await waitFor(() => expect(screen.queryByText("Conferencia de IA")).not.toBeInTheDocument());
  });

  test("elimina un evento tras confirmar", async () => {
    api.getEvents.mockResolvedValue(events);
    api.deleteEvent.mockResolvedValue({});
    jest.spyOn(window, "confirm").mockReturnValue(true);
    setup();
    await screen.findByText("Conferencia de IA");
    fireEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);
    await waitFor(() => expect(api.deleteEvent).toHaveBeenCalledWith(1));
    await waitFor(() => expect(screen.queryByText("Conferencia de IA")).not.toBeInTheDocument());
  });

  test("muestra un error si la API falla", async () => {
    api.getEvents.mockRejectedValue(new Error("fail"));
    setup();
    expect(await screen.findByRole("alert")).toHaveTextContent("No se pudieron cargar los eventos");
  });
});

describe("EventDetailPage (integración)", () => {
  const setup = () =>
    render(
      <MemoryRouter initialEntries={["/eventos/2"]}>
        <Routes><Route path="/eventos/:id" element={<EventDetailPage />} /></Routes>
      </MemoryRouter>
    );
  const people = [{ id: 1, name: "Ana Torres", role: "Estudiante" }, { id: 2, name: "Luis Quispe", role: "Docente" }];
  const enrolled = [{ id: 1, eventId: 2, participantId: 1, participant: people[0] }];

  beforeEach(() => {
    api.getEvent.mockResolvedValue(events[1]);
    api.getParticipants.mockResolvedValue(people);
    api.getEnrollments.mockResolvedValue(enrolled);
  });

  test("muestra el evento y sus inscritos", async () => {
    setup();
    expect(await screen.findByText("Taller de React")).toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent("Ana Torres");
    expect(screen.getByText(/Inscritos \(1 de 2\)/)).toBeInTheDocument();
  });

  test("inscribe a un participante nuevo", async () => {
    api.enrollParticipant.mockResolvedValue({});
    setup();
    await screen.findByText("Taller de React");
    api.getEnrollments.mockResolvedValue([...enrolled, { id: 2, eventId: 2, participantId: 2, participant: people[1] }]);
    fireEvent.change(screen.getByLabelText("Participante"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Inscribir" }));
    expect(await screen.findByText("Inscripción registrada.")).toBeInTheDocument();
    expect(api.enrollParticipant).toHaveBeenCalledWith("2", "2");
  });

  test("rechaza una inscripción duplicada", async () => {
    setup();
    await screen.findByText("Taller de React");
    fireEvent.change(screen.getByLabelText("Participante"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Inscribir" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("ya está inscrita");
    expect(api.enrollParticipant).not.toHaveBeenCalled();
  });
});
