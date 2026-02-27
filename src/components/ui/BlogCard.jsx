import { Link } from "react-router-dom";
import { images } from "../../assets/images";

function BlogCard({ blog }) {
  return (
    <>
      <div className="blog_details">
        <div className="blog_image">
          <img
            src={blog?.mainImage}
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = images.notFoundImage;
            }}
            alt={blog?.title || "Image Not Found"}
          />
        </div>
        <div className="blog_content_container">
          <small>{blog?.date || "Date not available"}</small>
          <h4>{blog?.title || "No title available"}</h4>
          <Link to={`/blog/${blog.id}`}>
            Read More
            <img src={images.redArrow} className="readArrow" alt="readArrow" />
          </Link>
        </div>
      </div>
    </>
  );
}

export default BlogCard;
