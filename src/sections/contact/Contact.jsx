import "./Contact.css";
import { OfficeAdress } from "../../components";
function Contact() {
  return (
    <div className="main-content d-flex justify-content-center align-items-center flex-column p-5">
      <h1><b>Get in touch</b></h1>
      <div className="mt-4 row container gap-2">
        <div className="col-lg-5 col-12 mb-4 mb-lg-0">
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
</div>

        <div className="col-md-3 col-12">
          <OfficeAdress
            title="Office Adress"
            address="123 Main St, Anytown, USA"
            phone="123-456-7890"
            email="uK7eO@example.com"
          />
        </div>
        <div className="col-md-3 col-12">
          <OfficeAdress
            title="Algeria Office"
            address="15 Rue de la Paix, Alger, Algeria"
            phone="123-456-7890"
            email="xyz@Ksr.Dz"
          />
        </div>
      </div>
    </div>
  );
}

export default Contact;
