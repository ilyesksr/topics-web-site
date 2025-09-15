import img1 from "../../../assets/images/topics/undraw_online_ad_re_ol62.png";
import img2 from "../../../assets/images/topics/undraw_Group_video_re_btu7.png";
import img3 from "../../../assets/images/topics/undraw_viral_tweet_gndb.png";
import { TopicImageCard } from "../../../components/index.js";

function MarketingCards() {
  const cardsData = [
    {
      title: "Advertising",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, ad tempora libero tempore placeat quia.",
      image: img1,
      topicCount: 20,
      color: "#F50057",
    },
    {
      title: "video Content",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus ipsam vero, autem fugit earum obcaecati aliquam ullam?",
      image: img2,
      topicCount: 5,
      color: "#F50057",
    },
    {
      title: "Viral Tweet",
      description:
        "Some quick example text to build on the card title and make up the bulk of the card's content.",
      image: img3,
      topicCount: 12,
      color: "#F50057",
    },
  ];
  return (
    <div className="row h-100">
      {cardsData.map((card, index) => (
        <div className="col-md-4 d-flex mb-3">
          <TopicImageCard
          key={index}
          title={card.title}
          description={card.description}
          image={card.image}
          topicCount={card.topicCount}
          color={card.color}
        />
        </div>
      ))}
    </div>
  );
}

export default MarketingCards;
