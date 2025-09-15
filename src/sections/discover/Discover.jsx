import "./Discover.css";
import { RiSearchLine } from "react-icons/ri";
import card1Img from "../../assets/images/topics/undraw_Remote_design_team_re_urdx.png";
import { TopicImageCard, SocialMediaCard } from "../../components/index.js";
function Discover() {
  return (
    <>
      <div className="discover">
        <div className="container text-light text-center">
          <h1 className="fw-bolder">Discover. Learn. Enjoy</h1>
          <h5 className="fw-bold">platform for creatives around the world</h5>
          <div className="row justify-content-center mt-3">
            <div className="col-md-9 col-lg-7">
              <div className="input-group">
                <span className="input-group-text search-icon">
                  <RiSearchLine />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Design, Illustration, Photography"
                />
                <span className="input-group-text search-button">
                  <button className="primary-button">Search</button>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cards-container">
        <div className="row justify-content-center align-items-stretch gap-3 px-5">
          <div className="card-1 col-md-3 col-12">
            <TopicImageCard
              title="Web Design"
              description="Some quick example text to build on the card title and make up the bulk of the card's content."
              image={card1Img}
              topicCount={10}
              color="#00B0FF"
            />
          </div>
          <div className="card-2 col-md-5 col-12"><SocialMediaCard/></div>
        </div>
      </div>
    </>
  );
}

export default Discover;
