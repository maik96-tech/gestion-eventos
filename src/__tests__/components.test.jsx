import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import EventForm, { validate } from "../components/EventForm";

const event = { id: 1, title: "Taller de React", type: "Taller", date: "2026-12-20", place: "Lab 3", capacity: 20 };

describe("EventCard", () => {
  test("muestra título, tipo y lugar", () => {
    render(<MemoryRouter><EventCard event={event} onDelete={() => {}} /></MemoryRouter>);
    expect(screen.getByText("Taller de React")).toBeInTheDocument();
    expect(screen.getByText("Taller")).toBeInTheDocument();
    expect(screen.getByText("Lab 3")).toBeInTheDocument();
  });

  test("llama a onDelete con el evento", () => {
    const onDelete = jest.fn();
    render(<MemoryRouter><EventCard event={event} onDelete={onDelete} /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(onDelete).toHaveBeenCalledWith(event);
  });
});

describe("SearchBar", () => {
  test("notifica el texto escrito", () => {
    const onChange = jest.fn();
    render(<SearchBar value="" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Buscar eventos"), { target: { value: "react" } });
    expect(onChange).toHaveBeenCalledWith("react");
  });
});

describe("EventForm", () => {
  test("validate detecta campos vacíos", () => {
    const errors = validate({ title: "", date: "", place: "", capacity: "0" });
    expect(Object.keys(errors)).toEqual(["title", "date", "place", "capacity"]);
  });

  test("no envía si hay errores y los muestra", () => {
    const onSubmit = jest.fn();
    render(<EventForm onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("button", { name: "Guardar evento" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Escribe el nombre del evento.")).toBeInTheDocument();
  });

  test("envía los datos cuando el formulario es válido", () => {
    const onSubmit = jest.fn();
    render(<EventForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText("Nombre del evento"), { target: { name: "title", value: "Seminario" } });
    fireEvent.change(screen.getByLabelText("Fecha"), { target: { name: "date", value: "2027-01-10" } });
    fireEvent.change(screen.getByLabelText("Lugar"), { target: { name: "place", value: "Aula 1" } });
    fireEvent.change(screen.getByLabelText("Capacidad"), { target: { name: "capacity", value: "30" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar evento" }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ title: "Seminario", capacity: 30 }));
  });
});
