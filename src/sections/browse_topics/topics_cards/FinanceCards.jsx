import img1 from "../../../assets/images/topics/undraw_Finance_re_gnv2.png";
import img2 from "../../../assets/images/topics/undraw_Graduation_re_gthn.png";
import { TopicImageCard } from "../../../components/index.js";

function FinanceCards() {
  const cardsData = [
    {
      title: "Investment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus ipsam vero, autem fugit earum obcaecati aliquam ullam?",
      image: img1,
      topicCount: 20,
      color: "#536DFE",
    },
    {
      title: "Finance",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum magnam velit dolor pariatur nostrum et facere enim minima ipsa ipsam!",
      image: img2,
      topicCount: 5,
      color: "#536DFE",
    },
  ];
  return (
    <div className="row h-100">
      {cardsData.map((card, index) => (
        <div className="col-md-6 d-flex mb-3">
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

export default FinanceCards;
