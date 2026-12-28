import { useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-16 h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link to="/">
            <img src={assets.logo} alt="Logo" className="h-10" />
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 text-lg">
          <li>
            <Link
              to="/"
              className="hover:text-red-500 cursor-pointer transition"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/menu"
              className="hover:text-red-500 cursor-pointer transition"
            >
              Menu
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-red-500 cursor-pointer transition"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-red-500 cursor-pointer transition"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/track-order"
              className="hover:text-red-500 cursor-pointer transition"
            >
              Track Order
            </Link>
          </li>
        </ul>

        {/* Icons + Button + Hamburger */}
        <div className="flex items-center gap-4">
          <img
            src={assets.search_icon}
            alt="Search"
            className="h-6 cursor-pointer hover:scale-110 transition"
          />
          <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="relative">
            <img
              src={assets.basket_icon}
              alt="Cart"
              className="h-6 cursor-pointer hover:scale-110 transition"
            />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 min-w-5 rounded-full bg-red-500 px-1 text-center text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Desktop Button */}
          <Link to="/signin" className="hidden md:inline-block relative px-5 py-2.5 overflow-hidden rounded-full group bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold">
            <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-300 ease-out group-hover:translate-x-full"></span>
            <span className="relative">Sign in</span>
          </Link>

          {/* Hamburger / Cross Icon */}
          <button
            className="md:hidden flex items-center justify-center z-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <img
                src={assets.cross_icon}
                alt="Close Menu"
                className="h-7 w-7 cursor-pointer"
              />
            ) : (
              <img
                src={assets.burger_img}
                alt="Menu"
                className="h-7 w-7 cursor-pointer"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Sidebar */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white z-40 transform transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 list-none">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-red-500 cursor-pointer text-2xl"
          >
            Home
          </Link>
          <Link
            to="/menu"
            onClick={() => setMenuOpen(false)}
            className="hover:text-red-500 cursor-pointer text-2xl"
          >
            Menu
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-red-500 cursor-pointer text-2xl"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="hover:text-red-500 cursor-pointer text-2xl"
          >
            Contact
          </Link>
          <Link
            to="/track-order"
            onClick={() => setMenuOpen(false)}
            className="hover:text-red-500 cursor-pointer text-2xl"
          >
            Track Order
          </Link>
          <Link
            to="/signin"
            onClick={() => setMenuOpen(false)}
            className="hover:text-red-500 cursor-pointer text-2xl"
          >
            Sign in
          </Link>

          <Link
            to="/menu"
            onClick={() => setMenuOpen(false)}
            className="relative px-8 py-3 overflow-hidden rounded-full group bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold mt-4"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-300 ease-out group-hover:translate-x-full"></span>
            <span className="relative">Order Now</span>
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
