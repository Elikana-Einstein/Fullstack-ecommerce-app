// layouts/UserLayout.jsx
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <hr className="mt-10"/>

      <Footer />
    </>
  );
};

export default UserLayout;