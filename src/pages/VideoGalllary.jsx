import LightGallery from "lightgallery/react";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgVideo from "lightgallery/plugins/video";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-video.css";

import CommonHero from "../components/common/CommonHero";
import { photoGallary } from "../dummyData/data";

function VideoGalllary() {
  return (
    <>
      <CommonHero title="Video Gallery" />

      <section className="photoGallary_section">
        <div className="container">
          <LightGallery
            speed={500}
            selector="a"
            plugins={[lgThumbnail, lgVideo]}
          >
            <div className="row g-4">
              {photoGallary.map((img, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <a
                    data-src="https://www.youtube.com/watch?v=AKmql48K29w&list=RDo3sAxIqody8&index=24"
                    data-poster={img}
                    className="Video_popUp"
                  >
                    <div className="photo_gallary_image videoGallaryPlay_icon">
                      <img src={img} alt="video thumbnail" />
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </LightGallery>
        </div>
      </section>
    </>
  );
}

export default VideoGalllary;
