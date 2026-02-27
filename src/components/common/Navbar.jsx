import { Link, useLocation } from "react-router-dom";
import { images } from "../../assets/images";
// import { useEffect, useState } from "react";
import useNavbarScroll from "../../hooks/useNavbarScroll";
import { motion } from "framer-motion";

function Navbar() {
  // by creating custom hook
  const isScrolled = useNavbarScroll(50);

  // another way
  // const [isScrolled, setIsScrolled] = useState(false);

  // const handleScroll = () => {
  //   if (window.scrollY > 50) {
  //     setIsScrolled(true);
  //   } else {
  //     setIsScrolled(false);
  //   }
  // };

  // useEffect(() => {
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  const location = useLocation();
  const currentPage = location.pathname;

  return (
    <>
      <motion.nav
        initial={{y:-50, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration :1, ease: "easeInOut"}}
        className={`navbar nav_bar_large navbar-expand-lg ${
          isScrolled ? "nav_scrolled" : ""
        }`}
        id="navbar"
      >
        <div className="container">
          <Link to="/">
            <div className="company_logo ">
              <img src={images.logo} alt="Logo" />
            </div>
          </Link>
          <button
            className="navbar-toggler"
            data-bs-toggle="offcanvas"
            href="#offcanvasExample"
            role="button"
            type="button"
            aria-label="Toggle navigation"
          >
            <div className="menu_btn_bar">
              <p />
              <p />
              <p />
            </div>
          </button>
          {/* Offcanvas Menu */}
          <div
            className="offcanvas offcanvas-start "
            id="offcanvasExample"
            tabIndex={-1}
            aria-labelledby="offcanvasExampleLabel"
          >
            <div className="offcanvas-header">
              <p className="menu_text">Menu</p>
              <button
                type="button"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
                className="custom-close-btn"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="offcanvas-body d-lg-flex align-items-lg-center ">
              <ul className="navbar-nav  mx-lg-auto flex-wrap justify-content-end align-items-center  mb-lg-0  gap-lg-4 ">
                <li
                  className={`nav-item ${currentPage === "/" ? "active" : ""}`}
                >
                  <Link className="nav-link" aria-current="page" to={"/"}>
                    Home
                  </Link>
                </li>
                <li
                  className={`nav-item ${
                    currentPage === "/about" ? "active" : ""
                  }`}
                >
                  <Link className="nav-link" to={"about"}>
                    About
                  </Link>
                </li>
                <li
                  className={`nav-item ${
                    currentPage === "/menu" ? "active" : ""
                  }`}
                >
                  <Link className="nav-link" to={"menu"}>
                    Menu
                  </Link>
                </li>
                <li
                  className={`nav-item ${
                    currentPage === "/services" ? "active" : ""
                  }`}
                >
                  <Link className="nav-link" to={"services"}>
                    Services
                  </Link>
                </li>
                <li
                  className={`nav-item ${
                    currentPage === "/contact" ? "active" : ""
                  }`}
                >
                  <Link className="nav-link" to={"contact"}>
                    Contact
                  </Link>
                </li>
                <li
                  className={`nav-item ${
                    currentPage === "/booking" ? "active" : ""
                  }`}
                >
                  <Link className="nav-link" to={"booking"}>
                    Book A Table
                  </Link>
                </li>
                <li className="nav-item d-lg-none">
                  <Link className="nav-link" to={"testimonilals"}>
                    Testimonials
                  </Link>
                </li>
                <li className="nav-item d-lg-none">
                  <Link className="nav-link" to={"/blogs"}>
                    Blogs
                  </Link>
                </li>
                <li className="nav-item d-lg-none">
                  <Link className="nav-link" to={"photo-gallary"}>
                    Photo Gallery
                  </Link>
                </li>
                <li className="nav-item d-lg-none">
                  <Link className="nav-link" to={"video-gallary"}>
                    Video Gallery
                  </Link>
                </li>
              </ul>
              <div className="nav_bar_contact d-none d-lg-flex">
                <div className="icon">
                  <img src={images.deliveryMan} alt="DeliveryIcon" />
                </div>
                <div className="d-flex flex-column">
                  <p>ORDER IN NOW</p>
                  <Link to="tel:+1250-897-1024">+1 250-897-1024</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}

export default Navbar;
