import { Link } from "react-router-dom";
import { images } from "../assets/images";

const NotFound = () => {
  return (
    <>
      <div className="not_found_image">
        <img src={images.notfound} alt="Not Found Image" />

        <div className="go_back_btn">
          <Link to={"/"}>Go back to home page</Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
