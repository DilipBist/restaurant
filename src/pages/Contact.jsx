import { Link } from "react-router-dom";
import { images } from "../assets/images";
import CommonHero from "../components/common/CommonHero";
import GetOfferBanner from "../components/common/GetOfferBanner";
import ContactForm from "../components/forms/ContactForm";
import { motion } from "framer-motion";
import {
  slideLeft,
  slideRight,
  staggerParent,
} from "../animations/motionVariants";

function Contact() {
  return (
    <>
      <CommonHero title="Contact Us" img={images.hotelBook} />

      {/* contact from  */}
      <ContactForm />
      {/* contact from  */}

      {/* contact details  */}
      <section className="contact_address_section">
        <div className="container">
          <div className="row g-5 justify-content-center align-items-center">
            <motion.div
              className="col-lg-5"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="contact_address_content">
                <motion.div
                  className="address_cotent_container"
                  variants={slideLeft}
                >
                  <div className="image_icon">
                    <img src={images.locationIcon} alt="locationIcon" />
                  </div>
                  <div>
                    <h5>Address</h5>
                    <Link to="#">2464 Royal Ln. Mesa, New Jersey 45463</Link>
                  </div>
                </motion.div>
                <motion.div
                  className="address_cotent_container"
                  variants={slideLeft}
                >
                  <div className="image_icon">
                    <img src={images.callIcon} alt="callIcon" />
                  </div>
                  <div>
                    <h5>Phone</h5>
                    <Link to="#">+1 (800) 234-65-78</Link>
                    <Link to="#">+1 (800) 999-23-59</Link>
                  </div>
                </motion.div>
                <motion.div
                  className="address_cotent_container"
                  variants={slideLeft}
                >
                  <div className="image_icon">
                    <img src={images.clockIcon} alt="clockIcon" />
                  </div>
                  <div>
                    <h5>Opening Hours</h5>
                    <p>Monday - Friday from 8am to 9pm</p>
                    <p>Saturday from 9am to 4pm</p>
                    <p>Sunday from 9am to 4pm</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              className="col-lg-5"
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="address_image">
                <img src={images.tableImage} alt="Table Image" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* contact details  */}
      <GetOfferBanner />
    </>
  );
}

export default Contact;
