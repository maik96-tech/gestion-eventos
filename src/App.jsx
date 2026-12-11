import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import EventsPage from "./pages/EventsPage";
import EventFormPage from "./pages/EventFormPage";
import EventDetailPage from "./pages/EventDetailPage";
import ParticipantsPage from "./pages/ParticipantsPage";

export default function App() {
  return (
    <>
      <NavBar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<EventsPage />} />
          <Route path="/eventos/nuevo" element={<EventFormPage />} />
          <Route path="/eventos/:id" element={<EventDetailPage />} />
          <Route path="/eventos/:id/editar" element={<EventFormPage />} />
          <Route path="/participantes" element={<ParticipantsPage />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <div className="container">Aplicaciones Web</div>
      </footer>
    </>
  );
}
