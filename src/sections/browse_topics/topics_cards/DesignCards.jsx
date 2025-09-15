import img1 from "../../../assets/images/topics/undraw_Remote_design_team_re_urdx.png";
import img2 from "../../../assets/images/topics/undraw_Redesign_feedback_re_jvm0.png";
import img3 from "../../../assets/images/topics/colleagues-working-cozy-office-medium-shot.png";
import { TopicImageCard } from "../../../components/index.js";

function DesignCards() {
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
      color: "#00B0FF",
    },
    {
      title: "Logo Design",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, ad tempora libero tempore placeat quia.",
      image: img3,
      topicCount: 10,
      color: "#00B0FF",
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

export default DesignCards;
