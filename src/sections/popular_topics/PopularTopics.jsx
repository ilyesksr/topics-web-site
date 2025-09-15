import "./PopularTopics.css";
import img1 from "../../assets/images/topics/undraw_Remote_design_team_re_urdx.png";
import img2 from "../../assets/images/topics/undraw_online_ad_re_ol62.png";
import img3 from "../../assets/images/topics/undraw_Podcast_audience_re_4i5q.png";

import { TopicLandscapImageCard } from "../../components/index.js";
function PopularTopics() {
  const cardsData = [
    {
      title: "Web Design",
      description:
        "Some quick example text to build on the card title and make up the bulk of the card's content.",
      image: img1,
      topicCount: 8,
      color: "#00B0FF",
    },
    {
      title: "Graphic",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus, recusandae rem! Consequatur vitae quibusdam reprehenderit amet cum recusandae quod temporibus?",
      image: img2,
      topicCount: 13,
      color: "##F50057",
    },
    {
      title: "Logo Design",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, ad tempora libero tempore placeat quia.",
      image: img3,
      topicCount: 10,
      color: "##F9A826",
    },
  ];

  return (
    <div className="container d-flex flex-column align-items-center my-5">
      <h3 className="fw-bold mb-4">Popular Topics</h3>
      <div className="row justify-content-center">
        {cardsData.map((cardData) => (
          <div className="col-md-7 col-12 mb-4" key={cardData.title}>
            <TopicLandscapImageCard
              title={cardData.title}
              description={cardData.description}
              image={cardData.image}
              topicCount={cardData.topicCount}
              color={cardData.color}
            />
          </div>
        ))}
      </div>
      <nav aria-label="...">
        <ul className="pagination">
          <li className="page-item">
            <a href="#" className="page-link">
              Previous
            </a>
          </li>
          <li className="page-item active">
            <a className="page-link" href="#" aria-current="page">
              1
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              3
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              4
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              Next
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default PopularTopics;
