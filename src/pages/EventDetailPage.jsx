import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEvent, getEnrollments, getParticipants, enrollParticipant } from "../services/api";
import { formatDate } from "../components/EventCard";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [selected, setSelected] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getEvent(id), getEnrollments(id), getParticipants()])
      .then(([ev, en, pa]) => { setEvent(ev); setEnrollments(en); setParticipants(pa); })
      .catch(() => setError("No se pudo cargar el evento."));
  }, [id]);

  const enroll = async () => {
    setMessage(""); setError("");
    if (!selected) return setError("Elige un participante.");
    if (enrollments.some((e) => e.participantId === Number(selected))) return setError("Esa persona ya está inscrita.");
    if (enrollments.length >= event.capacity) return setError("El evento ya alcanzó su capacidad.");
    try {
      await enrollParticipant(id, selected);
      setEnrollments(await getEnrollments(id));
      setSelected("");
      setMessage("Inscripción registrada.");
    } catch {
      setError("No se pudo inscribir al participante.");
    }
  };

  if (!event) return error ? <div className="alert alert-danger" role="alert">{error}</div> : <p>Cargando evento...</p>;

  return (
    <>
      <Link to="/" className="d-inline-block mb-3">Volver a eventos</Link>
      <h1 className="h3">{event.title}</h1>
      <p className="text-muted">{event.type}, {formatDate(event.date)}, {event.place}</p>
      <p>{event.description}</p>
      <h2 className="h5 mt-4">Inscritos ({enrollments.length} de {event.capacity})</h2>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {message && <div className="alert alert-success" role="status">{message}</div>}
      <div className="input-group mb-3" style={{ maxWidth: 480 }}>
        <select aria-label="Participante" className="form-select" value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">Elige un participante</option>
          {participants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <button type="button" className="btn btn-primary" onClick={enroll}>Inscribir</button>
      </div>
      {enrollments.length === 0 ? (
        <p className="text-muted">Aún no hay inscritos.</p>
      ) : (
        <ul className="list-group">
          {enrollments.map((e) => (
            <li className="list-group-item" key={e.id}>{e.participant.name} <span className="text-muted">({e.participant.role})</span></li>
          ))}
        </ul>
      )}
    </>
  );
}
