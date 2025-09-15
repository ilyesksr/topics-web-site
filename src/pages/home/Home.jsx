import "./home.css";
import {
  Discover,
  BrowseTopics,
  AskedQuestions,
  Contact,
} from "../../sections/index.js";
function Home() {
  return (
    <>
      <Discover />
      <BrowseTopics />
      <AskedQuestions />
      <Contact />
    </>
  );
}

export default Home;
