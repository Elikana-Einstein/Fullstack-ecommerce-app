import { useState } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Navbar = () => {
    const [visible, setVisible] = useState(false);
    const active = useStore((state)=>state.activeLink);
    const setActive = useStore((state)=>state.setActiveNav);
    const toggleSearchBar = useStore((state)=>state.toggleSearchBar)
    const navigate = useNavigate()
  return (
    <nav className="flex items-center justify-between py-5 font-medium px-4 sm:px-10 md:px-12 lg:px-20 xl:px-40 bg-orange-800 backdrop-blur-md sticky top-0 z-50 sticky-nav">
      
      {/* Logo */}
      <img
        src={assets.logo}
        alt="Logo"
        className="w-36 max-sm:w-18 cursor-pointer"
      />

      {/* Desktop Navigation */}
      <nav className="hidden sm:flex gap-5 text-sm text-gray-700">
          <Link to="/" className={`flex flex-col items-center gap-1 ${active === "home" ? "border-b-3" : ""}`} onClick={() => setActive("home")}>
            <p>HOME</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>

          <Link to="/collection" className={`flex flex-col items-center gap-1 ${active === "collection" ? "border-b-3" : ""}`} onClick={() => setActive("collection")}>
            <p>COLLECTION</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>

          <Link to="/about" className={`flex flex-col items-center gap-1 ${active === "about" ? "border-b-3" : ""}`} onClick={() => setActive("about")}>
            <p>ABOUT</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>

          <Link to="/contact" className={`flex flex-col items-center gap-1 ${active === "contact" ? "border-b-3" : ""}`} onClick={() => setActive("contact")}>
            <p>CONTACT</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>
      </nav>

      {/* Right Side Icons */}
      <div className="flex items-center gap-6">
        
        {/* Search */}
        <img
        onClick={toggleSearchBar}
          src={assets.search_icon}
          alt="Search"
          className="w-5 cursor-pointer"
        />

        {/* Profile */}
        <img
        onClick={()=>navigate('/login')}
          src={assets.profile_icon}
          alt="Profile"
          className="w-5 cursor-pointer"
        />

        {/* Cart */}
        <div className="relative cursor-pointer">
          <img
          onClick={()=>navigate('/cart')}
            src={assets.cart_icon}
            alt="Cart"
            className="w-5 min-w-5"
          />

          <p className="absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            1
          </p>
        </div>

        {/* Hamburger Menu */}
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          alt="Menu"
          className="w-5 cursor-pointer sm:hidden"
        />
      </div>

      {/* Sidebar Menu for Mobile */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all duration-300 ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-600">

          {/* Back Button */}
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img
              src={assets.dropdown_icon}
              alt="Back"
              className="h-4 rotate-180"
            />
            <p>Back</p>
          </div>

          {/* Mobile Links */}
          <a
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            href="/"
          >
            HOME
          </a>

          <a
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            href="/collection"
          >
            COLLECTION
          </a>

          <a
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            href="/about"
          >
            ABOUT
          </a>

          <a
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            href="/contact"
          >
            CONTACT
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;