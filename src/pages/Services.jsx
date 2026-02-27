import { Autoplay, Navigation, Pagination } from "swiper/modules";
import CommonHero from "../components/common/CommonHero";
import CommonPhotoGallary from "../components/common/CommonPhotoGallary";
import ButtonLink from "../components/ui/ButtonLink";
import { clientReviews, services } from "../dummyData/data";
import { Swiper, SwiperSlide } from "swiper/react";
import GetOfferBanner from "../components/common/GetOfferBanner";
import ReviewCard from "../components/ui/ReviewCard";
import { fadeUp, opacity, staggerParent } from "../animations/motionVariants";
import { motion } from "framer-motion";

function Services() {
  return (
    <>
      {/* common hero  */}
      <CommonHero title="DISCOVER OUR SERVICES" />
      {/* common hero  */}

      {/* hotel services  section  */}
      <section className="invite_section_container hotel_Service_container">
        <div className="container">
          {/* ==== HTML FOR LARGE SCREEN == */}
          <motion.div
            className="row g-4 d-none d-md-flex"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service) => (
              <motion.div
                className="col-md-6 col-lg-3"
                key={service.id}
                variants={opacity}
              >
                <div className="service_detials_container">
                  <div className="icon_image">
                    <img src={service.icon} alt="Image icon" />
                  </div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* ======== HTML FOR SMALL SCREEN(IN SLIDER)===== */}
          {/* Mobile Slider */}
          <div className="row d-md-none">
            <div className="col-12">
              {/* Swiper */}
              <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                }}
                breakpoints={{
                  640: { slidesPerView: 1, spaceBetween: 20 },
                  768: { slidesPerView: 4, spaceBetween: 40 },
                }}
                className="mySwiperServiceSlider"
              >
                {services.map((service) => (
                  <SwiperSlide>
                    <div className="service_detials_container">
                      <div className="icon_image">
                        <img src={service.icon} alt="Icon Image" />
                      </div>
                      <h4>{service.title}</h4>
                      <p>{service.description}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          <div className="d-flex align-items-center justify-content-center mt-5">
            <ButtonLink
              to={"services"}
              text={"OUR SERVICES"}
              className={"buttton_bg_black"}
            />
          </div>
        </div>
      </section>
      {/* hotel services  section  */}

      {/* client review section  */}
      <section className="invite_section_container hotel_Service_container">
        <div className="container">
          <motion.h3
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            Clien's Reviews
          </motion.h3>

          <motion.div
            className="row"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="col-12 position-relative client_swiper">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                navigation={{
                  nextEl: ".client_swiper .swiper-button-next",
                  prevEl: ".client_swiper .swiper-button-prev",
                }}
                pagination={{ clickable: true }}
                slideToClickedSlide={true}
                breakpoints={{
                  640: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                  },
                  992: {
                    slidesPerView: 2,
                    spaceBetween: 40,
                  },
                }}
                className="mySwiperClientSwiper h-100"
              >
                {clientReviews.slice(0, 6).map((client, index) => (
                  <SwiperSlide key={index}>
                    <motion.div variants={opacity}>
                      <ReviewCard client={client} />
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="swiper-button-next d-none d-lg-block" />
              <div className="swiper-button-prev d-none d-lg-block" />
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="d-flex align-items-center justify-content-center mt-5"
          >
            <ButtonLink
              to={"reviews"}
              text={"VIEW REVIEWS"}
              className={"buttton_bg_black"}
            />
          </motion.div>
        </div>
      </section>
      {/* client review section  */}

      {/* photo gallary  */}
      <CommonPhotoGallary />
      {/* photo gallary  */}

      <GetOfferBanner />
    </>
  );
}

export default Services;
