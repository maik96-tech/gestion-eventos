import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import EventFormPage from "../pages/EventFormPage";
import * as api from "../services/api";

jest.mock("../services/api");

const setup = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<p>Pantalla de inicio</p>} />
        <Route path="/eventos/nuevo" element={<EventFormPage />} />
        <Route path="/eventos/:id/editar" element={<EventFormPage />} />
      </Routes>
    </MemoryRouter>
  );

const fill = (name, value) => fireEvent.change(screen.getByLabelText(name), { target: { value } });
const fillValid = () => {
  fill("Nombre del evento", "Seminario nuevo");
  fill("Fecha", "2027-02-01");
  fill("Lugar", "Aula 5");
  fill("Capacidad", "25");
};

beforeEach(() => jest.resetAllMocks());

describe("EventFormPage", () => {
  test("crea un evento y vuelve al inicio", async () => {
    api.createEvent.mockResolvedValue({ id: 9 });
    setup("/eventos/nuevo");
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: "Registrar evento" }));
    await waitFor(() => expect(api.createEvent).toHaveBeenCalledWith(expect.objectContaining({ title: "Seminario nuevo", capacity: 25 })));
    expect(await screen.findByText("Pantalla de inicio")).toBeInTheDocument();
  });

  test("muestra un error si la API falla al crear", async () => {
    api.createEvent.mockRejectedValue(new Error("fail"));
    setup("/eventos/nuevo");
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: "Registrar evento" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo guardar el evento");
  });

  test("carga los datos y actualiza un evento existente", async () => {
    api.getEvent.mockResolvedValue({ id: 3, title: "Taller de React", type: "Taller", date: "2026-12-20", place: "Lab 3", capacity: 20, description: "" });
    api.updateEvent.mockResolvedValue({});
    setup("/eventos/3/editar");
    expect(await screen.findByDisplayValue("Taller de React")).toBeInTheDocument();
    fill("Lugar", "Lab 5");
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    await waitFor(() => expect(api.updateEvent).toHaveBeenCalledWith("3", expect.objectContaining({ place: "Lab 5" })));
    expect(await screen.findByText("Pantalla de inicio")).toBeInTheDocument();
  });

  test("avisa si el evento a editar no existe", async () => {
    api.getEvent.mockRejectedValue(new Error("404"));
    setup("/eventos/99/editar");
    expect(await screen.findByRole("alert")).toHaveTextContent("No se encontró el evento");
  });
});
