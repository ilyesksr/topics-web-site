import "./ContactForm.css";

function ContactForm() {
  return (
    <div className="d-flex justify-content-center align-items-center p-5 " style={{backgroundColor :"rgb(232, 252, 247)"}}>
      <div className="row">
        <div className="col-md-7 col-12">
        <h2 className="fw-bold">We'd love to hear from you</h2>
        <div className="row mb-3 mt-4">
          <div className="col-md-6 mb-md-0 mb-3 col-12">
            <input className="form-control custom-input w-100" type="text" placeholder="First Name" />
          </div>
          <div className="col-md-6 col-12">
            <input className="form-control custom-input w-100" type="text" placeholder="Last Name" />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-12">
            <input className="form-control custom-input w-100" type="email" placeholder="Email" />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-12">
            <textarea className="form-control custom-input w-100" placeholder="Message" style={{height :"150px"}}></textarea>
          </div>
        </div>
        <div className="row">
          <div className="col-12 mb-md-0 mb-3">
            <button className="primary-button">Send Message</button>
          </div>
        </div>
      </div>
      <div className="col-md-5 col-12">
        <iframe
          className="google-map rounded-4 shadow"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d25663.501533314055!2d2.8282590110832335!3d36.483220980431305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sdz!4v1757617241627!5m2!1sen!2sdz"
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <h2 className="my-4 fw-bold">Topic Listing Center</h2>
        <p>Bay St &, Larkin St, San Francisco, CA 94109, United States</p>
      </div>
      </div>
    </div>
  );
}

export default ContactForm;
