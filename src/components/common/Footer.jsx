import { Link } from "react-router-dom";
import { images } from "../../assets/images";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faFacebook,
  faInstagram,
  faPinterest,
} from "@fortawesome/free-brands-svg-icons";
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { motion } from "framer-motion";
import { opacity, staggerParent } from "../../animations/motionVariants";

const Footer = () => {
  return (
    <>
      <div className="overflow-x-hidden">
        <motion.footer
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="container">
            <div className="row g-5 g-lg-4 border-bottom-footer">
              <div className="col-md-6 col-lg-3">
                <motion.div className="footer_first_Content" variants={opacity}>
                  <div className="footer_logo">
                    <Link to={"/"}>
                      <img src={images.footerLogo} alt="Logo" />
                    </Link>
                  </div>
                  <p>
                    Welcome to Restaurant, where great food meets warm
                    hospitality.
                  </p>
                  <div className="footer_social_links">
                    <Link to="#" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faTwitter} />
                    </Link>

                    <Link to="#" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faFacebook} />
                    </Link>

                    <Link to="#" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faInstagram} />
                    </Link>

                    <Link to="#" target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon icon={faPinterest} />
                    </Link>
                  </div>
                </motion.div>
              </div>
              <div className="col-md-6 col-lg-3">
                <motion.div className="links_container" variants={opacity}>
                  <h5>QUICK LINKS</h5>
                  <ul>
                    <li>
                      <Link to={"/"}>Home</Link>
                    </li>
                    <li>
                      <Link to={"blog"}>blog</Link>
                    </li>
                    <li>
                      <Link to={"about"}>about</Link>
                    </li>
                    <li>
                      <Link to={"contact"}>contact</Link>
                    </li>
                    <li>
                      <Link to={"menu"}>menu</Link>
                    </li>
                    <li>
                      <Link to={"booking"}>book a table</Link>
                    </li>
                    <li>
                      <Link to={"services"}>services</Link>
                    </li>
                    <li>
                      <Link to={"photo-gallery"}>photo gallery</Link>
                    </li>
                    <li>
                      <Link to={"testimonilals"}>testimonilals</Link>
                    </li>
                    <li>
                      <Link to={"video-gallery"}>video gallery</Link>
                    </li>
                  </ul>
                </motion.div>
              </div>
              <div className="col-md-6 col-lg-3">
                <motion.div className="links_container" variants={opacity}>
                  <h5>GET IN TOUCH</h5>
                  <div className="footer_location_container">
                    <div className="d-flex gap-2">
                      <FontAwesomeIcon icon={faLocationDot} />
                      <Link
                        to="https://maps.app.goo.gl/jEg6Roep9dRjTbX59"
                        target="_blank"
                      >
                        88 Broklyn Golden Road Street, New York. USA
                      </Link>
                    </div>
                    <div className="d-flex gap-2">
                      <FontAwesomeIcon icon={faEnvelope} />
                      <Link to="mailto:company@gmail.com">
                        company@gmail.com
                      </Link>
                    </div>
                    <div className="d-flex gap-2">
                      <FontAwesomeIcon icon={faPhone} />
                      <Link to="tel:+92 (8800) - 8632">+92 (8800) - 8632</Link>
                    </div>
                  </div>
                </motion.div>
              </div>
              <div className="col-md-6 col-lg-3">
                <motion.div
                  className="links_container open_hours"
                  variants={opacity}
                >
                  <h5>OPENING HOURS</h5>
                  <ul>
                    <li>Mon - Thu</li>
                    <li>9:00 AM - 7:00 PM</li>
                    <li>Friday</li>
                    <li>9:00 AM - 6:00 PM</li>
                    <li>Saturday</li>
                    <li>Closed</li>
                    <li>Sunday</li>
                    <li>Closed</li>
                  </ul>
                </motion.div>
              </div>
            </div>
            <motion.div className="allright_reserved" variants={opacity}>
              <p>
                © {new Date().getFullYear()} Restaurant, all rights reserved.
              </p>
            </motion.div>
          </div>
        </motion.footer>
      </div>
    </>
  );
};

export default Footer;
