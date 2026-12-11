import { NavLink, Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand navbar-dark app-nav">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <span className="brand-mark" aria-hidden="true" />
          Eventos Académicos
        </Link>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/" end>Eventos</NavLink>
          <NavLink className="nav-link" to="/participantes">Participantes</NavLink>
        </div>
      </div>
    </nav>
  );
}
