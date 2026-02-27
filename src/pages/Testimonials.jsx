import { useState } from "react";
import { images } from "../assets/images";
import CommonHero from "../components/common/CommonHero";
import ReviewCard from "../components/ui/ReviewCard";
import { clientReviews } from "../dummyData/data";

function Testimonials() {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const reviewsPerPage = 6;

  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = clientReviews.slice(
    indexOfFirstReview,
    indexOfLastReview
  );

  const totalPages = Math.ceil(clientReviews.length / reviewsPerPage);

  const handlePageChange = (page) => {
    setLoading(true); // start loading

    setTimeout(() => {
      setCurrentPage(page);
      setLoading(false); // stop loading
    }, 600); // simulate delay
  };

  return (
    <>
      <CommonHero title="testimonials" img={images.test1} />

      <section className="client_testinomial_section">
        <div className="container">
          <div className="row g-4">
            {(loading
              ? Array.from({ length: reviewsPerPage })
              : currentReviews
            ).map((client, index) => (
              <div className="col-lg-6" key={index}>
                <ReviewCard client={client || {}} loading={loading} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination d-flex justify-content-center mt-4">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                disabled={loading}
                className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
                style={{
                  padding: "8px 14px",
                  margin: "16px 10px 0 0",
                  border: "1px solid #ccc",
                  background: currentPage === i + 1 ? "#000" : "#fff",
                  color: currentPage === i + 1 ? "#fff" : "#000",
                  opacity: loading ? 0.5 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                  borderRadius: "4px",
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonials;
