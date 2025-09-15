import './Contact.css'
import { ContactForm } from "../../sections/index.js";
import { BreadCrumb } from "../../components/index.js";
function contact() {
  return (
    <>
    <BreadCrumb page1='Home' current='Contact Form'/>
    <ContactForm/>
    </>
  )
}

export default contact