import { Link, NavLink } from "react-router";

export default function Navbar() {
  return (
  <> <nav className="nav-hero navbar navbar-expand-lg  border-bottom border-secondary ">
  <div className="container">
    <Link className=" nav-text me-3" to="#">
        <i className="fa-solid fa-film icon"></i>
        eLoop Movie
        <span className="navIcon">Zone</span>
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link mx-2 text-secondary fw-bold" aria-current="page" to="/movies">Movies</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link mx-2 text-secondary fw-bold" to="/tv">Tv</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link mx-2 text-secondary fw-bold" to="/series">Series</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav></>
  )
}
