import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import HomeCourses from "./components/HomeCourses";
import Testimonial from "./components/Testimonial";
import Courses from "./components/Courses";
import CourseDetailPage from "./components/CourseDetailPage";
import AboutUsPage from "./components/AboutUsPage";
import FacultyPage from "./components/FacultyPage";
import ContactPage from "./components/ContactPage";

const Home = () => (
  <>
    <Banner />
    <HomeCourses />
    <Testimonial />
  </>
);

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetailPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <ToastContainer />
    </BrowserRouter>
  );
};

export default App;
