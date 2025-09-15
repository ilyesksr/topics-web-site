import "./SocialMediaCard.css";
import { BsFacebook } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";
import { BsPinterest } from "react-icons/bs";
import { BsBookmark } from "react-icons/bs";
function SocialMediaCard() {
  return (
    <div className="card rounded-4 h-100 shadow">
            <div className="card-body">
              <h5 className="card-title fw-bold">Finance</h5>
              <p className="card-text fw-light">
                Topic Listing Template includes homepage, listing page, detail
                page, and contact page. You can feel free to edit and adapt for
                your CMS requirements.
              </p>
              <button className="primary-button">Learn More</button>
            </div>
            <div className="card-footer d-flex justify-content-between">
              <div className="d-flex align-items-center">
                <span className="fw-semibold">Share :</span>
                <a className="btn" href="https://facebook.com">
                  <BsFacebook />
                </a>
                <a className="btn" href="https://pinterest.com">
                  <BsPinterest />
                </a>
                <a className="btn" href="https://twitter.com">
                  <BsTwitterX />
                </a>
              </div>
              <a className="btn" href="#">
                <BsBookmark />
              </a>
            </div>
          </div>
  )
}

export default SocialMediaCard