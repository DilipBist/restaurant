import CommonPhotoGallary from "../components/common/CommonPhotoGallary";
import GetOfferBanner from "../components/common/GetOfferBanner";
import { Swiper, SwiperSlide } from "swiper/react";
import ButtonLink from "../components/ui/ButtonLink";
import { Navigation, Pagination } from "swiper/modules";
import ReviewCard from "../components/ui/ReviewCard";
import { chefDetails, clientReviews } from "../dummyData/data";
import CommonHero from "../components/common/CommonHero";
import { images } from "../assets/images";
import ChefCard from "../components/common/ChefCard";
import { motion } from "framer-motion";
import {
  fadeUp,
  imageVariant,
  opacity,
  staggerParent,
} from "../animations/motionVariants";

function About() {
  return (
    <>
      <CommonHero title="DISCOVER OUR STORY" img={images.herobg} />

      {/* how it begins  */}
      <section className="how_it_begins">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="how_it_begins_left_content">
                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  HOW IT BEGINS
                </motion.h2>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  Welcome to Restaurant, where every dish is crafted with
                  passion and every bite tells a story. We believe great food
                  brings people together, and that's why we pour our hearts into
                  creating flavorful, high-quality meals that make you feel
                  right at home.
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  From fresh, locally sourced ingredients to recipes made with
                  love, our mission is simple—serve delicious food in a warm and
                  welcoming atmosphere. Whether you're here for a cozy dinner, a
                  celebration, or just a bite of something amazing, we're here
                  to make every moment special. Come hungry, leave happy. That's
                  the Restaurant way!
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  As a proud member of the community, we're committed to giving
                  back and making a positive impact wherever we can. From
                  supporting local artisans and farmers to hosting events that
                  celebrate diversity and inclusion, we believe in using our
                  platform to spread joy and goodwill in our neighborhood and
                  beyond.
                </motion.p>
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  className="signature"
                >
                  Ze Sergio
                </motion.div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="how_it_begins_right_section">
                <div className="d-flex flex-column gap-15">
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="large_img"
                  >
                    <img src={images.tableImage} alt="TableImages" />
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className=" small_counter_container"
                  >
                    <h3>750+</h3>
                    <p>Positive feedbacks</p>
                  </motion.div>
                </div>
                <div className="d-flex flex-column gap-15">
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="small_counter_container_black"
                  >
                    <h3>50%</h3>
                    <p>Turnover increased</p>
                  </motion.div>
                  <motion.div
                    variants={imageVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="large_img"
                  >
                    <img src={images.tableImage2} alt="TableImages" />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* how it begins  */}

      {/* history of the food  */}
      <section className="history_of_food">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 order-2 order-lg-1">
              <motion.div
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="history_image h-100"
              >
                <img
                  src={images.crowdImage}
                  alt="image"
                  className="object-fit-cover h-100 w-100"
                />
              </motion.div>
            </div>
            <div className="col-lg-6 order-1 order-lg-2">
              <div className="history_content_container">
                <motion.h3
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  We Have Been Creating Fresh And Delicious Taste Of Food Since
                  1998
                </motion.h3>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  Welcome to Restaurant, where every dish is crafted with
                  passion and every bite tells a story. We believe great food
                  brings people together, and that's why we pour our hearts into
                  creating flavorful, high-quality meals that make you feel
                  right at home.
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  From fresh, locally sourced ingredients to recipes made with
                  love, our mission is simple—serve delicious food in a warm and
                  welcoming atmosphere. Whether you're here for a cozy dinner, a
                  celebration, or just a bite of something amazing, we're here
                  to make every moment special. Come hungry, leave happy. That's
                  the Restaurant way
                </motion.p>
                <div className="feedback_container">
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="feedBAckCounter"
                  >
                    <h4>
                      <span className="counter" data-count={750}>
                        0
                      </span>
                      +
                    </h4>
                    <p>Positive feedbacks</p>
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="feedBAckCounter"
                  >
                    <h4>
                      <span className="counter" data-count={456}>
                        0
                      </span>
                      +
                    </h4>
                    <p>Success Stories</p>
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="feedBAckCounter"
                  >
                    <h4>
                      <span className="counter" data-count={1230}>
                        0
                      </span>
                      +
                    </h4>
                    <p>Happy Clients</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* history of the food  */}

      {/* chefs details  */}
      <section className="chefs_details_container">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                our best chefs
              </motion.h2>

              <motion.div
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Swiper
                  className="mySwiperChefs h-100"
                  modules={[Navigation, Pagination]}
                  spaceBetween={20}
                  slidesPerView={1}
                  navigation={false}
                  pagination={false}
                  slideToClickedSlide={true}
                  breakpoints={{
                    576: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    992: {
                      slidesPerView: 3,
                      spaceBetween: 20,
                    },
                    1300: {
                      slidesPerView: 4,
                      spaceBetween: 20,
                    },
                  }}
                >
                  {chefDetails.map((chef, index) => (
                    <SwiperSlide key={index}>
                      <motion.div variants={opacity}>
                        <ChefCard
                          image={chef.image}
                          chefName={chef.name}
                          position={chef.position}
                        />
                      </motion.div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* chefs details  */}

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

      {/* photo gallary section  */}
      <CommonPhotoGallary />
      {/* photo gallary section  */}

      {/* Get offer section  */}
      <GetOfferBanner />
      {/* Get offer section  */}
    </>
  );
}

export default About;
