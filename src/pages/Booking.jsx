import { Link } from "react-router-dom";
import { images } from "../assets/images";
import CommonHero from "../components/common/CommonHero";
import BookingForm from "../components/forms/BookingForm";
import GetOfferBanner from "../components/common/GetOfferBanner";

function Booking() {
  return (
    <>
      <CommonHero title="booking" img={images.hotelBook1} />

      {/* booking form  */}
      <div className="book_a_table_section">
        <div className="container">
          <div className="contact_white_bg contact_white_bg_two">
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
      </div>
      {/* booking form  */}

      <GetOfferBanner />
    </>
  );
}

export default Booking;
