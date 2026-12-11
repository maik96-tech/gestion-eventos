import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ParticipantsPage from "../pages/ParticipantsPage";
import * as api from "../services/api";

jest.mock("../services/api");

beforeEach(() => {
  jest.resetAllMocks();
  api.getParticipants.mockResolvedValue([{ id: 1, name: "Ana Torres", email: "ana@u.pe", role: "Estudiante" }]);
});

test("lista los participantes existentes", async () => {
  render(<ParticipantsPage />);
  expect(await screen.findByText(/Ana Torres/)).toBeInTheDocument();
});

test("rechaza un correo inválido", async () => {
  render(<ParticipantsPage />);
  await screen.findByText(/Ana Torres/);
  fireEvent.change(screen.getByLabelText("Nombre completo"), { target: { name: "name", value: "Luis" } });
  fireEvent.change(screen.getByLabelText("Correo"), { target: { name: "email", value: "luis" } });
  fireEvent.click(screen.getByRole("button", { name: "Registrar participante" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("correo válido");
  expect(api.createParticipant).not.toHaveBeenCalled();
});

test("registra un participante válido", async () => {
  api.createParticipant.mockResolvedValue({ id: 2, name: "Luis Quispe", email: "luis@u.pe", role: "Docente" });
  render(<ParticipantsPage />);
  await screen.findByText(/Ana Torres/);
  fireEvent.change(screen.getByLabelText("Nombre completo"), { target: { name: "name", value: "Luis Quispe" } });
  fireEvent.change(screen.getByLabelText("Correo"), { target: { name: "email", value: "luis@u.pe" } });
  fireEvent.click(screen.getByRole("button", { name: "Registrar participante" }));
  await waitFor(() => expect(screen.getByText(/Luis Quispe/)).toBeInTheDocument());
});
