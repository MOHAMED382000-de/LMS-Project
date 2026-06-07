import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar/Navbar";
import DasboardPage from "./components/DasboardPage/DasboardPage";
import AddPage from "./components/AddPage/AddPage";
import ListPage from "./components/ListPage/ListPage";
import BookingsPage from "./components/BookingsPage/BookingsPage";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<DasboardPage />} />
        <Route path="/addcourse" element={<AddPage />} />
        <Route path="/listcourse" element={<ListPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
};

export default App;
