import { useState } from "react";

const TYPES = ["Conferencia", "Taller", "Seminario"];
const EMPTY = { title: "", type: "Conferencia", date: "", place: "", capacity: "", description: "" };

export const validate = (v) => {
  const e = {};
  if (!v.title.trim()) e.title = "Escribe el nombre del evento.";
  if (!v.date) e.date = "Elige una fecha.";
  if (!v.place.trim()) e.place = "Indica el lugar.";
  if (!(Number(v.capacity) > 0)) e.capacity = "La capacidad debe ser mayor a 0.";
  return e;
};

export default function EventForm({ initial = EMPTY, onSubmit, submitting = false, submitLabel = "Guardar evento" }) {
  const [values, setValues] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit({ ...values, capacity: Number(values.capacity) });
  };

  const field = (name, label, props = {}) => (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">{label}</label>
      <input id={name} name={name} className={`form-control ${errors[name] ? "is-invalid" : ""}`}
        value={values[name]} onChange={change} {...props} />
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate>
      {field("title", "Nombre del evento")}
      <div className="mb-3">
        <label htmlFor="type" className="form-label">Tipo</label>
        <select id="type" name="type" className="form-select" value={values.type} onChange={change}>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      {field("date", "Fecha", { type: "date" })}
      {field("place", "Lugar")}
      {field("capacity", "Capacidad", { type: "number", min: 1 })}
      <div className="mb-3">
        <label htmlFor="description" className="form-label">Descripción</label>
        <textarea id="description" name="description" rows={3} className="form-control"
          value={values.description} onChange={change} />
      </div>
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? "Guardando..." : submitLabel}
      </button>
    </form>
  );
}
