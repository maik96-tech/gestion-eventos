import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NavBar from "../components/NavBar";
import App from "../App";
import * as api from "../services/api";

jest.mock("../services/api");

describe("NavBar", () => {
  test("muestra los enlaces y marca la sección activa", () => {
    render(<MemoryRouter initialEntries={["/participantes"]}><NavBar /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Eventos" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Participantes" })).toHaveClass("active");
  });
});

describe("App (rutas)", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    api.getEvents.mockResolvedValue([]);
    api.getParticipants.mockResolvedValue([]);
  });

  test("la ruta / muestra la lista de eventos", async () => {
    render(<MemoryRouter initialEntries={["/"]}><App /></MemoryRouter>);
    expect(await screen.findByRole("heading", { name: "Eventos académicos" })).toBeInTheDocument();
    expect(screen.getByText("Ingeniería Web, Universidad Continental")).toBeInTheDocument();
  });

  test("la ruta /participantes muestra el formulario de participantes", async () => {
    render(<MemoryRouter initialEntries={["/participantes"]}><App /></MemoryRouter>);
    expect(await screen.findByRole("heading", { name: "Registrar participante" })).toBeInTheDocument();
  });

  test("la ruta /eventos/nuevo muestra el formulario de evento", () => {
    render(<MemoryRouter initialEntries={["/eventos/nuevo"]}><App /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Registrar evento" })).toBeInTheDocument();
  });
});
