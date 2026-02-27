// import { useState } from "react";
import { photoGallary } from "../dummyData/data";
import CommonHero from "../components/common/CommonHero";
import GetOfferBanner from "../components/common/GetOfferBanner";
import LightGallery from "lightgallery/react";
// import styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
// import plugins if you need
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

function PhotoGallery() {
  // const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      {/* common banner image  */}
      <CommonHero title="Photo Gallary" />
      {/* common banner image  */}

      {/* <section className="photoGallary_section">
        <div className="container">
          <div className="row g-4">
            {photoGallary.map((gallary, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div
                  className="photo_gallary_image"
                  onClick={() => setSelectedImage(gallary)}
                >
                  <img src={gallary} alt="photo Gallary Image" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* POPUP MODAL */}
      {/* {selectedImage && (
        <div className="popup_overlay" onClick={() => setSelectedImage(null)}>
          <div className="popup_image_box" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Popup" />
            <button
              className="close_btn"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )} */}

      {/* second using the libary  */}
      {/* LightGallery Popup Section */}
      <section className="photoGallary_section">
        <div className="container">
          {/* <h3 className="text-center">Light Gallery popup</h3> */}

          <LightGallery
            // onInit={onInit}
            speed={500}
            selector="a"
            plugins={[lgThumbnail, lgZoom]}
          >
            <div className="row g-4">
              {photoGallary.map((img, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div className="photo_gallary_image">
                    <a href={img}>
                      <img src={img} alt="photo Gallary Image" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </LightGallery>
        </div>
      </section>

      {/* get offer  */}
      <GetOfferBanner />
      {/* get offer  */}
    </>
  );
}

export default PhotoGallery;
