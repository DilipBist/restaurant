import { Link } from "react-router-dom";
import { images } from "../assets/images";
import CommonHero from "../components/common/CommonHero";
import BlogCard from "../components/ui/BlogCard";
import { blogDetails } from "../dummyData/data";
import GetOfferBanner from "../components/common/GetOfferBanner";
import { useState } from "react";
import BlogSkeleton from "../components/ui/BlogSkeleton";

function Blog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const blogsPerPage = 6;

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const currentBlogs = blogDetails.slice(indexOfFirstBlog, indexOfLastBlog);

  const totalPages = Math.ceil(blogDetails.length / blogsPerPage);
  const handlePageChange = (page) => {
    setLoading(true); // TURN ON SKELETON

    setTimeout(() => {
      setCurrentPage(page);
      setLoading(false); // TURN OFF SKELETON
    }, 800); // smooth transition
  };

  const featuredBlog = blogDetails[5];
  return (
    <>
      <CommonHero title="discover our blogs" img={images.homeslider2} />

      {/* blog image  */}
      <section className="blog_section">
        <div className="container">
          <div className="row g-4 d-none d-lg-flex">
            <div className="col-lg-8">
              <div className="large_image_container">
                <img
                  src={featuredBlog?.mainImage}
                  alt={featuredBlog?.title || "Blog Image"}
                />
              </div>

              <div className="large_blog_text_content">
                <small>{featuredBlog?.date}</small>
                <h4>{featuredBlog?.title}</h4>
                <p>{featuredBlog?.content1[0]}</p>

                <Link to={`/blog/${featuredBlog?.id}`}>
                  Read More
                  <img
                    src={images.redArrow}
                    className="readArrow"
                    alt="readArrow"
                  />
                </Link>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="row g-4 ">
                {blogDetails.slice(0, 2).map((blog) => (
                  <div className="col-12" key={blog.id}>
                    <BlogCard blog={blog} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="row mt-4 g-4">
            {loading
              ? [...Array(6)].map((_, i) => (
                  <div className="col-md-6 col-lg-4" key={i}>
                    <BlogSkeleton />
                  </div>
                ))
              : currentBlogs.map((blog) => (
                  <div className="col-md-6 col-lg-4" key={blog.id}>
                    <BlogCard blog={blog} />
                  </div>
                ))}
          </div>
        </div>
      </section>
      <div className="pagination_container d-flex justify-content-center mt-4">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => handlePageChange(i + 1)}
            className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
            style={{
              padding: "8px 14px",
              margin: "0 5px",
              border: "1px solid #ccc",
              background: currentPage === i + 1 ? "#000" : "#fff",
              color: currentPage === i + 1 ? "#fff" : "#000",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* blog image  */}

      <GetOfferBanner />
    </>
  );
}

export default Blog;
