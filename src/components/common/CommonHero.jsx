import { Link, useLocation } from "react-router-dom";
import { images } from "../../assets/images";
import { fadeUp } from "../../animations/motionVariants";
import {motion} from 'framer-motion'

function CommonHero({ title, img, currentPage }) {
  const location = useLocation();
  const currentRoute = location.pathname.replace("/", "");
  return (
    <>
      <section className="overlay_image">
        {img ? (
          <img src={img} alt="Banner Image" className="inner_image" />
        ) : (
          <img
            src={images.homeslider3}
            alt="Banner Image"
            className="inner_image"
          />
        )}

        <div className="hero_title_heading_container">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            {title || "No Title Added Yet"}
          </motion.h1>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="d-flex align-items-center gap-1"
          >
            <Link to={"/"}>Home</Link>
            <span>/</span>
            <p>{currentPage || currentRoute}</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default CommonHero;
