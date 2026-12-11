# Gestión de Eventos Académicos

App React para gestionar eventos y participantes (Ingeniería Web, Evaluación Final).

## Uso
```bash
npm install
npm start        # API (json-server, puerto 3001) + app (Vite, puerto 5173)
npm test         # pruebas unitarias y de integración
npm run coverage # reporte de cobertura
npm run cy:open  # pruebas funcionales con Cypress (con npm start encendido)
npm run cy:run   # las mismas pruebas en modo consola
```

## Estructura
- `src/components`: NavBar, EventCard, EventForm, SearchBar
- `src/pages`: EventsPage, EventFormPage, EventDetailPage, ParticipantsPage
- `src/services/api.js`: todas las llamadas REST con Axios
- `db.json`: datos de la API simulada (events, participants, enrollments)
