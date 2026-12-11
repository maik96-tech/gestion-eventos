import { Link } from "react-router-dom";

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("es-PE", { dateStyle: "long" });

export default function EventCard({ event, onDelete }) {
  const d = new Date(`${event.date}T00:00:00`);
  const day = d.toLocaleDateString("es-PE", { day: "2-digit" });
  const month = d.toLocaleDateString("es-PE", { month: "short" }).replace(".", "");

  return (
    <article className="event-card">
      <div className="event-date" aria-hidden="true">
        <span className="day">{day}</span>
        <span className="month">{month}</span>
      </div>
      <div className="event-body">
        <span className={`type-tag type-${event.type.toLowerCase()}`}>{event.type}</span>
        <h2>{event.title}</h2>
        <p className="meta"><time dateTime={event.date}>{formatDate(event.date)}</time></p>
        <p className="meta">{event.place}</p>
        <p className="meta">Capacidad: {event.capacity} personas</p>
        <div className="event-actions">
          <Link className="btn btn-sm btn-primary" to={`/eventos/${event.id}`}>Ver detalle</Link>
          <Link className="btn btn-sm btn-outline-primary" to={`/eventos/${event.id}/editar`}>Editar</Link>
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDelete(event)}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
