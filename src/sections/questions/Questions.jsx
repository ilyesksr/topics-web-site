import "./Questions.css";
import img1 from "../../assets/images/faq_graphic.jpg";
function AskedQuestions() {
  return (
    <div className="asked-questions container my-5">
      <h1>
        Frequently Asked
        <br />
        Questions
      </h1>
      <div className="row">
        <img className="col-md-5" src={img1} alt="questions" />
        <div
          className="accordion accordion-flush col-md-7 align-self-center"
          id="accordionFlushExample"
        >
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseOne"
                aria-expanded="false"
                aria-controls="flush-collapseOne"
              >
                What is Topic Listing?
              </button>
            </h2>
            <div
              id="flush-collapseOne"
              className="accordion-collapse collapse"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body">
                Topic Listing is free Bootstrap 5 CSS template. You are not
                allowed to redistribute this template on any other template
                collection website without our permission. Please contact
                TemplateMo for more detail. Thank you.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseTwo"
                aria-expanded="false"
                aria-controls="flush-collapseTwo"
              >
                How to find a topic?
              </button>
            </h2>
            <div
              id="flush-collapseTwo"
              className="accordion-collapse collapse"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body">
                You can search on Google with keywords such as templatemo
                portfolio, templatemo one-page layouts, photography, digital
                marketing, etc.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseThree"
                aria-expanded="false"
                aria-controls="flush-collapseThree"
              >
                Does it need to pay?
              </button>
            </h2>
            <div
              id="flush-collapseThree"
              className="accordion-collapse collapse"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body">
                You can modify any of this with custom CSS or overriding our
                default variables. It's also worth noting that just about any
                HTML can go within the .accordion-body, though the transition
                does limit overflow.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AskedQuestions;
