import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEvent, createEvent, updateEvent } from "../services/api";
import EventForm from "../components/EventForm";

export default function EventFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(id ? null : undefined);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getEvent(id).then(setInitial).catch(() => setError("No se encontró el evento."));
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (id) await updateEvent(id, data);
      else await createEvent(data);
      navigate("/");
    } catch {
      setError("No se pudo guardar el evento. Inténtalo de nuevo.");
      setSubmitting(false);
    }
  };

  return (
    <div className="col-lg-7">
      <h1 className="h3 mb-3">{id ? "Editar evento" : "Registrar evento"}</h1>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {initial !== null && (
        <EventForm initial={initial} onSubmit={handleSubmit} submitting={submitting}
          submitLabel={id ? "Guardar cambios" : "Registrar evento"} />
      )}
    </div>
  );
}
