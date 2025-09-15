import "./TopicLandscapImageCard.css";
import PropTypes from "prop-types";

function TopicLandscapImageCard(props) {
  return (
    <div className="card rounded-4 h-100 shadow">
      <div className="row card-body d-flex align-items-center">
        <div className="col-md-5 col-12">
          <img
            className="card-img-bottom mt-auto custom-image me-3"
            src={props.image}
            alt={props.title}
          />
        </div>

        <div className="col-md-7 col-12 d-flex flex-column justify-content-between">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="card-title fw-bold">{props.title}</h5>
            <p
              className="card-subtitle topic-count"
              style={{ backgroundColor: props.color }}
            >
              {props.topicCount}
            </p>
          </div>
          <p className="card-text fw-light flex-grow-1">{props.description}</p>
          <button className="primary-button align-self-start fw-bold">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

TopicLandscapImageCard.propTypes = {
  title: PropTypes.string,
  topicCount: PropTypes.number,
  description: PropTypes.string,
  image: PropTypes.string,
  color: PropTypes.string,
};

export default TopicLandscapImageCard;
