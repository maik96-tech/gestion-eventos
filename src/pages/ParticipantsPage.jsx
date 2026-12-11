import { useEffect, useState } from "react";
import { getParticipants, createParticipant } from "../services/api";

const EMPTY = { name: "", email: "", role: "Estudiante" };

export default function ParticipantsPage() {
  const [participants, setParticipants] = useState([]);
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");

  useEffect(() => {
    getParticipants().then(setParticipants).catch(() => setError("No se pudieron cargar los participantes."));
  }, []);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!values.name.trim() || !/^\S+@\S+\.\S+$/.test(values.email)) {
      return setError("Escribe un nombre y un correo válido.");
    }
    try {
      const created = await createParticipant(values);
      setParticipants([...participants, created]);
      setValues(EMPTY);
      setError("");
    } catch {
      setError("No se pudo registrar al participante.");
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-5">
        <h1 className="h3 mb-3">Registrar participante</h1>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <form onSubmit={submit} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Nombre completo</label>
            <input id="name" name="name" className="form-control" value={values.name} onChange={change} />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Correo</label>
            <input id="email" name="email" type="email" className="form-control" value={values.email} onChange={change} />
          </div>
          <div className="mb-3">
            <label htmlFor="role" className="form-label">Rol</label>
            <select id="role" name="role" className="form-select" value={values.role} onChange={change}>
              <option>Estudiante</option>
              <option>Docente</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Registrar participante</button>
        </form>
      </div>
      <div className="col-lg-7">
        <h2 className="h4 mb-3">Participantes ({participants.length})</h2>
        <ul className="list-group">
          {participants.map((p) => (
            <li key={p.id} className="list-group-item d-flex justify-content-between flex-wrap">
              <span>{p.name} <span className="text-muted">({p.role})</span></span>
              <span className="text-muted">{p.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
