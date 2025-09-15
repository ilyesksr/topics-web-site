import "./Footer.css";
import { RiSendBackward } from "react-icons/ri";
function Footer() {
  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-start flex-wrap row p-5 gap-md-0 gap-3">
      <div className="col-md-3 col-12">
        <a className="navbar-brand" href="#">
          <RiSendBackward /> <span>Topic</span>
        </a>
      </div>
      <div className="col-md-3 col-12">
        <h4>Resources</h4>
        <a className="link" href="">Home</a>
        <a className="link" href="">How it works</a>
        <a className="link" href="">FAQs</a>
        <a className="link" href="">Contact</a>
      </div>
      <div className="col-md-3 col-12 ">
        <h4>Informations</h4>
        <span className="secondary-text">305-123-4567</span>
        <span className="secondary-text">uK7eO@example.com</span>
      </div>
      <div className="col-md-3 col-12">
        <div class="dropdown mb-4">
          <button
            class="btn btn-secondary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            English
          </button>
          <ul class="dropdown-menu">
            <li>
              <a class="dropdown-item" href="#">
                Arabic
              </a>
            </li>
            <li>
              <a class="dropdown-item" href="#">
                Franch
              </a>
            </li>
          </ul>
        </div>
        <span className="contact-text mb-4">Copyright © 2048 Topic Listing Center. All rights reserved.</span>
        <span className="contact-text" >Implemented by <a className="dev-name" href="https://www.linkedin.com/in/ilyes-kesri" target="_blank" >Ilyes Kesri</a></span>
      </div>
    </div>
    </div>
  );
}

export default Footer;
