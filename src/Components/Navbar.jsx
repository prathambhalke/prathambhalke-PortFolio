import React, { useState } from "react";
import { Link } from "react-scroll";
import { FaTimes, FaBars } from "react-icons/fa";

const links = ["Home", "About", "Experience", "Skills", "Projects", "Blogs", "Contact"];

const Navbar = () => {
  const [nav, setNav] = useState(false);

  return (
    <nav className="flex justify-between items-center w-full h-16 px-4 z-20 bg-black text-white fixed top-0">
      <a
        href="#"
        className="text-5xl font-signature ml-2 mt-3 hover:text-orange-400 duration-500"
      >
        Prathamesh
      </a>

      <ul className="hidden lg:flex">
        {links.map((link) => (
          <li key={link}>
            <Link
              to={link}
              href={`#${link}`}
              smooth
              duration={500}
              className="px-4 cursor-pointer font-medium text-gray-400 hover:text-orange-500 duration-200"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setNav(!nav)}
        aria-label={nav ? "Close menu" : "Open menu"}
        aria-expanded={nav}
        className="p-2 z-10 text-gray-400 lg:hidden"
      >
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </button>

      {nav && (
        <ul className="lg:hidden flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-black to-gray-800 text-gray-300">
          {links.map((link) => (
            <li key={link} className="py-4">
              <Link
                to={link}
                href={`#${link}`}
                onClick={() => setNav(false)}
                smooth
                duration={500}
                className="px-4 cursor-pointer text-3xl hover:text-orange-500 duration-200"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
