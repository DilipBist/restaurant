import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import {
  clientReviews,
  // dishesData,
  heroSlides,
  instaImages,
  services,
} from "../dummyData/data";
import ButtonLink from "../components/ui/ButtonLink";
import { images } from "../assets/images";
import DishCard from "../components/ui/DishCard";
import ReviewCard from "../components/ui/ReviewCard";
import GetOfferBanner from "../components/common/GetOfferBanner";
import BookingForm from "../components/forms/BookingForm";
import CommonPhotoGallary from "../components/common/CommonPhotoGallary";
import { motion } from "framer-motion";
import {
  fadeUp,
  fadeIn,
  zoomIn,
  slideLeft,
  slideRight,
  staggerParent,
  opacity,
} from "../animations/motionVariants";
import useMeals from "../hooks/useMeals";
import DishSkeleton from "../components/ui/DishSkeleton";

function Home() {
  // get meals
  const { dishesData, loading } = useMeals();
  return (
    <>
      {/* hero section  */}
      <section className="home_page_hero_slider_container">
        {/* Swiper */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          spaceBetween={30}
          slidesPerView="auto"
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          effect={"fade"}
          navigation={true}
          pagination={{ clickable: true }}
          slideToClickedSlide={true}
          className="mySwiperHomeHero"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <img src={slide.image} alt="slider" />
              <div className="home_slide_content">
                <h1>{slide.title}</h1>
                <ButtonLink
                  to="booking"
                  text="BOOK A TABLE"
                  className="buttton_bg"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Swiper */}
      </section>

      {/* hero section  */}

      {/* invite section  */}
      <section className="invite_section_container">
        <div className="container">
          {/* HEADING */}
          <motion.h3
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            LAUGH, CELEBRATE, INVITE YOURSELF
          </motion.h3>
          <div className="row g-5">
            <div className="col-md-6 col-lg-4">
              <motion.div
                className="text_left "
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                <motion.p variants={slideLeft}>
                  Welcome to Restaurant—where passion meets flavor, and every
                  bite feels like home. Fresh ingredients, heartfelt recipes,
                  and a warm atmosphere make every meal special. Good food, good
                  people, great moments. Stay a while, savor the flavors, and
                  make memories around the table.
                </motion.p>
                <motion.div variants={slideLeft}>
                  Whether you're here for a casual bite or a special
                  celebration, we're all about serving up delicious food with a
                  side of hospitality. Sit back, relax, and enjoy—because every
                  meal should be an experience.✨
                </motion.div>
                <motion.div variants={slideLeft}>
                  <ButtonLink
                    to={"booking"}
                    text={"BOOK A TABLE"}
                    className={"buttton_bg_black"}
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* IMAGE */}
            <div className="col-md-6 col-lg-4">
              <motion.div
                className="foodImage"
                variants={zoomIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                <img
                  src={images.foodCircle}
                  alt="foodImage"
                  className="img-fluid"
                />
              </motion.div>
            </div>

            {/* NUMBERS AREA */}
            <div className="col-lg-4">
              <motion.div
                className="menu_numbers_contaienr"
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                <motion.div
                  className="d-flex gap-3 gap-xl-4 justify-content-between"
                  variants={slideRight}
                >
                  <p>We have been established since 25 years ago</p>
                  <h4>
                    <span className="counter" data-count={25}>
                      0
                    </span>
                    +
                  </h4>
                </motion.div>
                <motion.div
                  className="d-flex gap-3 gap-xl-4 justify-content-between"
                  variants={slideRight}
                >
                  <p>We have many of the best menus in our restaurant</p>
                  <h4>
                    <span className="counter" data-count={90}>
                      0
                    </span>
                    +
                  </h4>
                </motion.div>
                <motion.div
                  className="d-flex gap-3 gap-xl-4 justify-content-between"
                  variants={slideRight}
                >
                  <p>Expertly crafted dishes to enjoy</p>
                  <h4>
                    <span className="counter" data-count={99}>
                      0
                    </span>
                    +
                  </h4>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* invite section  */}

      {/* gif paly section  */}
      <section className="homePage_threeShape_image">
        <img src={images.gifVideo ? images.gifVideo : images.homeslider2} alt="GifVideo" className="object-fit-cover" />
      </section>
      {/* gif paly section  */}

      {/* Popular dish showcase section  */}
      <section className="popular_dish_showcase_container">
        <motion.div
          className="container"
          variants={staggerParent}
          initial="hidden"
          whileInView={"visible"}
          viewport={{ once: true, amount: 0.4 }}
        >
          <div className="row align-items-center g-5">
            <div className="col-lg-5 order-2 order-lg-1">
              <motion.div
                className="showCaseshape"
                variants={slideLeft}
              ></motion.div>
            </div>
            <div className="col-lg-7  order-1 order-lg-2">
              <div className="top_dishes_content_container">
                <motion.h4 variants={slideRight}>
                  THE DISHES EVERYONE LOVES
                </motion.h4>
                <div className="dish_content__container">
                  {/* dishesData */}
                  {dishesData.slice(0, 4).map((dish, index) => (
                    <motion.div key={index} variants={slideRight}>
                      <DishCard dish={dish} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      {/* Popular dish showcase section  */}

      {/* hotel services  section  */}
      <section className="invite_section_container hotel_Service_container">
        <div className="container">
          <motion.h3
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            MORE THAN JUST A MEAL
          </motion.h3>
          {/* ==== HTML FOR LARGE SCREEN == */}
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="row g-4 d-none d-md-flex"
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
          <motion.div
            className="d-flex align-items-center justify-content-center mt-5"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <ButtonLink
              to={"services"}
              text={"OUR SERVICES"}
              className={"buttton_bg_black"}
            />
          </motion.div>
        </div>
      </section>
      {/* hotel services  section  */}

      {/* menu discover section  */}
      <section className="menu_discover_section_container">
        <div className="container">
          <div className="discover_menu_bg">
            <div className="menu_border">
              <motion.h3
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                DISCOVER OUR DELICIOUS MENU
              </motion.h3>
              <div className="row g-0">
                <div className="col-lg-6">
                  <motion.div
                    className="top_dishes_content_container border_right"
                    variants={staggerParent}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <div className="dish_content__container padding_dishContiaer">
                      {/* {dishesData.slice(0, 4).map((dish, index) => {
                        return (
                          <motion.div key={index} variants={opacity}>
                            <DishCard dish={dish} />
                          </motion.div>
                        );
                      })} */}
                      {loading
                        ? Array.from({ length: 4 }).map((_, index) => (
                            <DishSkeleton key={index} />
                          ))
                        : dishesData.slice(0, 4).map((dish, id) => (
                            <motion.div key={id} variants={opacity}>
                              <DishCard dish={dish} />
                            </motion.div>
                          ))}
                    </div>
                  </motion.div>
                </div>
                <div className="col-lg-6">
                  <motion.div
                    className="top_dishes_content_container"
                    variants={staggerParent}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <div className="dish_content__container padding_dishContiaer">
                      {/* {dishesData.slice(4, 8).map((dish, index) => {
                        return (
                          <motion.div key={index} variants={opacity}>
                            <DishCard dish={dish} />
                          </motion.div>
                        );
                      })} */}
                      {loading
                        ? Array.from({ length: 4 }).map((_, index) => (
                            <DishSkeleton key={index} />
                          ))
                        : dishesData.slice(5, 9).map((dish, id) => (
                            <motion.div key={id} variants={opacity}>
                              <DishCard dish={dish} />
                            </motion.div>
                          ))}
                    </div>
                  </motion.div>
                </div>
              </div>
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
              to={"menu"}
              text={"VIEW MENU"}
              className={"buttton_bg_black"}
            />
          </motion.div>
        </div>
      </section>
      {/* menu discover section  */}

      {/* client review section  */}
      <section className="invite_section_container hotel_Service_container">
        <div className="container">
          <motion.h3
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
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
            className="d-flex align-items-center justify-content-center mt-5"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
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

      {/* contact form section      */}
      <section className="contact_from_section">
        <div className="container">
          <div className="contact_white_bg">
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="discover_menu_bg h-100">
                  <div className="menu_border timing_container">
                    <h4>Opening Times</h4>
                    <div className="time_details_container">
                      <ul>
                        <li>Mon - Thu</li>
                        <li>Friday</li>
                        <li>Saturday</li>
                        <li>Sunday</li>
                      </ul>
                      <ul>
                        <li>9:00 AM - 7:00 PM</li>
                        <li>9:00 AM - 6:00 PM</li>
                        <li>Closed</li>
                        <li>Closed</li>
                      </ul>
                    </div>
                    <div className="call_number">
                      <h4>Call us:</h4>
                      <Link to="tel:+1 250-897-1024">+1 250-897-1024</Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* contact form section      */}

      {/* photo gallary section  */}
      <CommonPhotoGallary />
      {/* photo gallary section  */}

      {/* Get offer section  */}
      <GetOfferBanner />
      {/* Get offer section  */}

      {/* insta slider  */}
      <section className="instagram_highlight_section">
        <div className="container-fluid">
          <motion.h3
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            INSTAGRAM HIGHLIGHTS
          </motion.h3>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="position-relative"
          >
            <Swiper
              slidesPerView={2}
              spaceBetween={15}
              navigation={{
                nextEl: ".custom_arrowInstaNext",
                prevEl: ".custom_arrowInstaPrev",
              }}
              breakpoints={{
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
              modules={[Navigation]}
              className="instaSlider"
            >
              {instaImages.map((img, index) => (
                <SwiperSlide key={index} className="item">
                  <motion.img src={img} alt="Dish Images" variants={opacity} />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="custom_arrowInstaPrev d-none d-lg-flex"></div>
            <div className="custom_arrowInstaNext d-none d-lg-flex"></div>
          </motion.div>

          <motion.div
            className="d-flex align-items-center justify-content-center mt-5"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link to="#">
              <div className="buttton_bg_black ">VIEW INSTAGRAM</div>
            </Link>
          </motion.div>
        </div>
      </section>
      {/* insta slider  */}
    </>
  );
}

export default Home;
