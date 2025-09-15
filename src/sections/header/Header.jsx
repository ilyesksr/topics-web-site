import "./Header.css";
import { Link } from "react-router-dom";
import { RiSendBackward } from "react-icons/ri";
import { BsPerson } from "react-icons/bs";
function Header() {
  return (
    <nav className="navbar navbar-expand-md">
      <div className="container-fluid container">
        <Link to="/" className="navbar-brand">
          <RiSendBackward /> <span>Topic</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNavDropdown"
        >
          <ul className="navbar-nav gap-4">
            <li className="nav-item">
              <Link to="/" className="nav-link active" aria-current="page">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Browse Topics
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                How it works
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                FAQs
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Pages
              </a>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/topics">
                    Topic Listing
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/contact">
                    Contact Form
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item d-block d-md-none">
              <Link
                to="/profile"
                className="btn btn-light profile-btn d-flex align-items-center justify-content-center"
              >
                <BsPerson />
              </Link>
            </li>
          </ul>
        </div>
        <a
          href="#"
          className="d-none d-md-block btn btn-light profile-btn d-flex align-items-center justify-content-center"
        >
          <BsPerson />
        </a>
      </div>
    </nav>
  );
}

export default Header;
