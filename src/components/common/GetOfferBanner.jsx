import { Link } from "react-router-dom";
import { images } from "../../assets/images";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeIn, imageVariant, staggerParent } from "../../animations/motionVariants";
// import { useRef } from "react";


const GetOfferBanner = () => {
  // const imageRef = useRef(null);
  // // Track scroll progress for parallax
  // const { scrollYProgress } = useScroll({
  //   target: imageRef,
  //   offset: ["start end", "end start"], // smooth parallax range
  // });
  // // Map scroll progress to movement (-40px to +40px)
  // const parallaxY = useTransform(scrollYProgress, [0, 1], [-100, 50]);

  return (
    <section className="get_offer_section">
      <div className="container">
        <div className="get_offer_bg_image">
          <div className="row g-0 position-relative">
            {/* TEXT SIDE */}
            <div className="col-md-6">
              <motion.div
                className="offer_Details_container"
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
              >
                <motion.div className="d-flex flex-column align-items-center gap-2">
                  <motion.h6 variants={fadeIn}>Offer</motion.h6>

                  <motion.h3 variants={fadeIn}>
                    Get 10% off your next pizza!
                  </motion.h3>

                  <motion.p variants={fadeIn}>
                    Why choose one when you can have more?
                  </motion.p>
                </motion.div>

                <motion.div className="buttton_bg_black" variants={fadeIn}>
                  Call Us: <Link to="tel:+1 250-897-1024">+1 250-897-1024</Link>
                </motion.div>
              </motion.div>
            </div>

            {/* IMAGE SIDE — PARALLAX
            <div className="col-6">
              <motion.div
                className="pizza_image_container"
                ref={imageRef}
                style={{ y: parallaxY }} // <-- PARALLAX EFFECT
              >
                <motion.img
                  src={images.pizzaImg}
                  alt="pizza"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            </div> */}

            <div className="col-6">
              <motion.img
                src={images.pizzaImg}
                alt="pizza"
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetOfferBanner;

// import { Link } from "react-router-dom";
// import { images } from "../../assets/images";

// const GetOfferBanner = () => {
//   return (
//     <>
//       <section className="get_offer_section">
//         <div className="container">
//           <div className="get_offer_bg_image">
//             <div className="row g-0 position-relative">
//               <div className="col-md-6">
//                 <div className="offer_Details_container">
//                   <div className="d-flex flex-column align-items-center gap-2">
//                     <h6>Offer</h6>
//                     <h3>Get 10% off your next pizza!</h3>
//                     <p>Why choose one when you can have more?</p>
//                   </div>
//                   <div className="buttton_bg_black">
//                     Call Us:{" "}
//                     <Link to="tel:+1 250-897-1024">+1 250-897-1024</Link>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-6 ">
//                 <div className="pizza_image_container">
//                   <img src={images.pizzaImg} alt="pizza" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default GetOfferBanner;
