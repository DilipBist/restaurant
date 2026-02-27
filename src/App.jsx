import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Menu from "./pages/Menu";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import PhotoGallary from "./pages/PhotoGallary";
import VideoGalllary from "./pages/VideoGalllary";
import Testimonials from "./pages/Testimonials";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="menu" element={<Menu />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
          <Route path="booking" element={<Booking />} />
          <Route path="blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="testimonilals" element={<Testimonials />} />
          <Route path="photo-gallery" element={<PhotoGallary />} />
          <Route path="video-gallery" element={<VideoGalllary />} />
          {/* 404 page not found  */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;

// import TopDishes from "./pages/TopDishes";

// function App() {
//   return (
//     <>
//       <h1 className="text-center my-5">Top Dishes</h1>
//       <TopDishes />
//     </>
//   );
// }

// export default App;
