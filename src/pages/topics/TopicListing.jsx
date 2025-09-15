import "./TopicListing.css";
import { PopularTopics, TrendingTopics } from "../../sections/index.js";
import { BreadCrumb } from "../../components/index.js";

function TopicListing() {
  return (
    <>
      <BreadCrumb page1='Home' current='Topic Listing'/>
      <PopularTopics />
      <TrendingTopics />
    </>
  );
}

export default TopicListing;
