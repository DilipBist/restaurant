import { useParams } from "react-router-dom";
import CommonHero from "../components/common/CommonHero";
import { images } from "../assets/images";
import { blogDetails } from "../dummyData/data";

function BlogDetails() {
  const { id } = useParams();

  // find blog by id
  const blog = blogDetails.find((b) => b.id === parseInt(id));

  if (!blog) {
    return;
    <h1 style={{ marginTop: "150px", textAlign: "center" }}>Blog Not Found</h1>;
  }
  return (
    <>
      <CommonHero title={blog.title} img={images.homeslider2} />

      <section className="individual_blog_section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="individual_blog_details">
                <div className="indiviual_blog_image">
                  <img
                    src={blog.mainImage}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = images.notFoundImage;
                    }}
                    alt={blog?.title || "Image Not Found"}
                  />
                </div>
                <div className="date">
                  <i className="fa-solid fa-calendar-days" />
                  <span>{blog.date}</span>
                </div>
                <div className="first_paragraph">
                  <p>{blog.content1[0]}</p>
                  <p>{blog.content1[1]}</p>
                </div>
                <div className="individual_land_mark">
                  <div className="qutation_icon">
                    <img src={images.quotation} alt="qutation" />
                  </div>
                  <p>{blog.quote}</p>
                  <h5>{blog.quoteAuthor}</h5>
                </div>
                <h3>{blog.heading}</h3>
                <p>{blog.content2}</p>
                <div className="product_details_images">
                  <div className="row g-4">
                    <div className="col-6">
                      <img
                        src={blog.images[0]}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = images.notFoundImage;
                        }}
                        alt={blog?.title || "Image Not Found"}
                      />
                    </div>
                    <div className="col-6">
                      <img
                        src={blog.images[1]}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = images.notFoundImage;
                        }}
                        alt={blog?.title || "Image Not Found"}
                      />
                    </div>
                  </div>
                </div>
                <p>{blog.content3}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogDetails;
