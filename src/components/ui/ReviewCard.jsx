import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as emptyStar } from "@fortawesome/free-regular-svg-icons";

function ReviewCard({ client, loading }) {
  const rating = client.rating;
  const fullStars = Math.floor(rating); //full star
  const hasHalfStar = rating % 1 >= 0.5; //half star
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0); // remaining empty star

  return (
    <>
      <div className="client_review_section_container">
        <div className="row g-2 g-md-4">
          <div className="col-md-6">
            <div className="client_profile">
              {loading ? (
                <div className="skeleton skeleton-img"></div>
              ) : (
                <img src={client.image} alt="Client Profile Image" />
              )}
            </div>
          </div>
          <div className="col-md-6">
            <div className="client_review_container">
              <div className="stars">
                {loading ? (
                  <div className="skeleton skeleton-stars"></div>
                ) : (
                  <>
                    {/* Full Stars */}
                    {/* {[...Array(fullStars)].map((_, i) => (
                  <FontAwesomeIcon key={`full-${i}`} icon={faStar} />
                ))} */}
                    {/* other way  */}
                    {Array.from({ length: fullStars }).map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} />
                    ))}

                    {/* Half Star */}
                    {hasHalfStar && <FontAwesomeIcon icon={faStarHalfStroke} />}

                    {/* Empty Stars */}
                    {[...Array(emptyStars)].map((_, i) => (
                      <FontAwesomeIcon key={`empty-${i}`} icon={emptyStar} />
                    ))}
                  </>
                )}
              </div>
              {/* review text */}
              {loading ? (
                <div>
                  <div className="skeleton skeleton-text"></div>
                  <div className="skeleton skeleton-text short"></div>
                </div>
              ) : (
                <p>"{client.review}"</p>
              )}
              {/* client name */}
              {loading ? (
                <div>
                  <div className="skeleton skeleton-title"></div>
                  <div className="skeleton skeleton-text short"></div>
                </div>
              ) : (
                <div className="client_name">
                  <h4>{client.name}</h4>
                  <p>{client.profession}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReviewCard;
