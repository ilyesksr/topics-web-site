import img1 from "../../../assets/images/topics/undraw_Graduation_re_gthn.png";
import img2 from "../../../assets/images/topics/undraw_Educator_re_ju47.png";
import { TopicImageCard } from "../../../components/index.js";

function EducationCards() {
  const cardsData = [
    {
      title: "Graduation",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque labore sequi ex nemo libero.",
      image: img1,
      topicCount: 7,
      color: "#00BFA6",
    },
    {
      title: "Educator",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde reprehenderit commodi itaque autem qui distinctio. Officia, totam iure!",
      image: img2,
      topicCount: 30,
      color: "#00BFA6",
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

export default EducationCards;
