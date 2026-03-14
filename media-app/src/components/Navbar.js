import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <Link className="navbar-brand" to="/">
          Sistema Películas
        </Link>

        <div className="collapse navbar-collapse">

          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link" to="/generos">
                Géneros
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/directores">
                Directores
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/productoras">
                Productoras
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/media">
                Películas / Series
              </Link>
            </li>

          </ul>

        </div>

      </div>

    </nav>

  );
};

export default Navbar;