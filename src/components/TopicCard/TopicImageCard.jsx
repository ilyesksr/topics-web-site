import './TopicImageCard.css'
import PropTypes from 'prop-types'

function TopicImageCard(props) {
  return (
    <div className="card rounded-4 h-100 shadow">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="card-title fw-bold">{props.title}</h5>
          <p className="card-subtitle topic-count" style={{ backgroundColor: props.color }}>{props.topicCount}</p>
        </div>
        <p className="card-text fw-light flex-grow-1">
          {props.description}
        </p>
        <img className="card-img-bottom mt-auto custom-image" src={props.image} alt={props.title} />
      </div>
    </div>
  );
}


TopicImageCard.propTypes = {
  title: PropTypes.string,
  topicCount: PropTypes.number,
  description: PropTypes.string,
  image: PropTypes.string,
  color: PropTypes.string
}

export default TopicImageCard;