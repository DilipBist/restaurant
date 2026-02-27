import { images } from "../assets/images";
import CommonHero from "../components/common/CommonHero";

function Menu() {
  return (
    <>
     <CommonHero 
      title='discover our menus'
      img={images.homeslider2}
     />
    </>
  );
}

export default Menu