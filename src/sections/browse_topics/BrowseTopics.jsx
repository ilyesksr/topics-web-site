import "./BrowseTopics.css";
import {
  DesignCards,
  FinanceCards,
  MarketingCards,
  EducationCards,
} from "../browse_topics/topics_cards/index.js";

function BrowseTopics() {
  const designTopics = ["Design", "Marketing", "Finance", "Education"];

  const designTabs = [
    <DesignCards />,
    <MarketingCards />,
    <FinanceCards />,
    <EducationCards />,
  ];
  return (
    <div className="d-flex flex-column align-items-center text-center">
      <h1 className="my-5 fw-bold">BrowseTopics</h1>
      <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
        {designTopics.map((topic, index) => (
          <li className="nav-item" role="presentation" key={index}>
            <button
              className={
                "nav-link topic-title" + (index === 0 ? " active" : "")
              }
              id={"pills-" + topic + "-tab"}
              data-bs-toggle="pill"
              data-bs-target={"#pills-" + topic}
              type="button"
              role="tab"
              aria-controls={"pills-" + topic}
              aria-selected="false"
            >
              {topic}
            </button>
          </li>
        ))}
      </ul>
      <div className="container tab-content" id="pills-tabContent">
        {designTabs.map((tab, index) => (
          <div
            key={index}
            className={"tab-pane fade " + (index === 0 ? " show active" : "")}
            id={"pills-" + designTopics[index]}
            role="tabpanel"
            aria-labelledby={"pills-" + designTopics[index] + "-tab"}
            tabIndex={index}
          >
            {tab}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseTopics;
