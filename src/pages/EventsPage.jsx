import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/api";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getEvents(search)
      .then((data) => { if (active) { setEvents(data); setError(""); } })
      .catch(() => active && setError("No se pudieron cargar los eventos. Revisa que la API esté encendida."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [search]);

  const handleDelete = async (event) => {
    if (!window.confirm(`¿Eliminar "${event.title}"?`)) return;
    try {
      await deleteEvent(event.id);
      setEvents((prev) => prev.filter((e) => e.id !== event.id));
    } catch {
      setError("No se pudo eliminar el evento.");
    }
  };

  const count = (t) => events.filter((e) => e.type === t).length;

  return (
    <>
      <section className="page-head">
        <div>
          <h1>Eventos académicos</h1>
          <p>Conferencias, talleres y seminarios para estudiantes y docentes.</p>
        </div>
        <Link className="btn btn-primary" to="/eventos/nuevo">Registrar evento</Link>
      </section>
      <section className="guide" aria-label="Cómo usar la plataforma">
        <h2>Cómo funciona</h2>
        <ol>
          <li><strong>Registra un evento</strong><span>Define nombre, fecha, lugar y capacidad.</span></li>
          <li><strong>Registra participantes</strong><span>Agrega estudiantes y docentes en la sección Participantes.</span></li>
          <li><strong>Inscribe y consulta</strong><span>Abre un evento con Ver detalle para inscribir y ver los inscritos.</span></li>
        </ol>
      </section>
      <div className="mb-4"><SearchBar value={search} onChange={setSearch} /></div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {loading && <p>Cargando eventos...</p>}
      {!loading && !error && (
        <div className="stats">
          {[["Total", events.length], ["Conferencias", count("Conferencia")], ["Talleres", count("Taller")], ["Seminarios", count("Seminario")]].map(([label, n]) => (
            <div className="stat" key={label}><span className="stat-n">{n}</span><span className="stat-l">{label}</span></div>
          ))}
        </div>
      )}
      <div className="row g-3">
        {events.map((ev) => (
          <div className="col-12 col-md-6 col-lg-4" key={ev.id}>
            <EventCard event={ev} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </>
  );
}
