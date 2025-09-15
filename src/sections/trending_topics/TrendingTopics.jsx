import "./TrendingTopics.css";

import img1 from "../../assets/images/topics/undraw_Finance_re_gnv2.png";
import { TopicImageCard, SocialMediaCard } from "../../components/index.js";
function TrendingTopics() {
  return (
    <div className="trending-topics">
      <div className="container py-5">
        <h2 className="fw-bold">Trending Topics</h2>
        <div className="row gap-3 mt-3 mb-5 align-items-stretch justify-content-center">
          <div className="card-1 col-md-5">
            <TopicImageCard
              title="Web Design"
              topicCount="8"
              description="Some quick example text to build on the card title and make up the bulk of the card's content."
              image={img1}
              color="#536DFE"
            />
          </div>
          <div className="col-md-5 card-2 ">
            <SocialMediaCard />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrendingTopics;
