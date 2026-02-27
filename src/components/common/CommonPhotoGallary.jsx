import { Swiper, SwiperSlide } from "swiper/react";
import ButtonLink from "../ui/ButtonLink";
import { Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import {
  fadeIn,
  fadeUp,
  opacity,
  staggerParent,
} from "../../animations/motionVariants";

const CommonPhotoGallary = () => {
  return (
    <section className="photoGallarySection invite_section_container">
      <div className="container">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          PHOTO GALLERY
        </motion.h3>
        {/* HTML FOR LARGE SCREEN  */}
        <motion.div
          className="row g-1 d-none d-lg-flex"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="col-lg-4">
            <div className="row g-0">
              <div className="col-12">
                <motion.div className="gallaryWrapper" variants={opacity}>
                  <div className="gallayMaskone" />
                </motion.div>
              </div>
              <div className="col-12">
                <motion.div className="gallaryWrapper4" variants={opacity}>
                  <div className="gallaryMaskFour" />
                </motion.div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="row g-5">
              <div className="col-12">
                <motion.div className="gallaryWrapper2" variants={opacity}>
                  <div className="gallaryMasktwo" />
                </motion.div>
              </div>
              <div className="col-12">
                <motion.div className="gallaryWrapper5" variants={opacity}>
                  <div className="gallaryMaskFive" />
                </motion.div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="row g-0">
              <div className="col-12">
                <motion.div className="gallaryWrapper3" variants={opacity}>
                  <div className="gallaryMaskthree" />
                </motion.div>
              </div>
              <div className="col-12">
                <motion.div className="gallaryWrapper6" variants={opacity}>
                  <div className="gallaryMaskSix" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
        {/* PHOTOT GALLARY HTML FORM SMALL SCREEN  */}
        <div className="row d-lg-none">
          <div className="col-12 position-relative client_swiper">
            {/* Swiper */}
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={true}
              pagination={{ clickable: true }}
              slideToClickedSlide={true}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                992: {
                  slidesPerView: 2,
                  spaceBetween: 40,
                },
              }}
              className="mySwiperClientSwiper h-100"
            >
              <SwiperSlide>
                <div className="gallaryWrapper">
                  <div className="gallayMaskone"></div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="gallaryWrapper4">
                  <div className="gallaryMaskFour"></div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="gallaryWrapper5">
                  <div className="gallaryMaskFive"></div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="gallaryWrapper3">
                  <div className="gallaryMaskthree"></div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="gallaryWrapper6">
                  <div className="gallaryMaskSix"></div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="d-flex align-items-center justify-content-center mt-5"
        >
          <ButtonLink
            to={"photo-gallery"}
            text={"PHOTO GALLARY"}
            className={"buttton_bg_black"}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CommonPhotoGallary;
