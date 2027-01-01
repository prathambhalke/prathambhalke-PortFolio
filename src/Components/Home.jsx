import React from "react";
import { Link } from "react-scroll";
import { FaArrowRight } from "react-icons/fa";

import Hero from "../assets/Hero3.jpg";
import { RESUME_URL } from "../socialLinks";

const Home = () => {
  return (
    <div
      name="Home"
      className="w-full pt-16 min-h-screen flex items-center bg-gradient-to-b from-black to-gray-800 via-black"
    >
      <div className="max-w-screen-lg w-full mx-auto flex flex-col items-center justify-center gap-10 px-6 py-12 md:flex-row md:justify-between lg:px-4">
        <div className="flex flex-col justify-center">
          <p className="text-orange-400 font-semibold pb-3">
            Prathamesh Bhalke, Pune, India
          </p>

          <h1 className="text-4xl sm:text-6xl font-bold text-white max-w-2xl">
            Frontend Engineer for 3D and accessible web
          </h1>

          <p className="text-gray-400 text-lg py-6 max-w-xl">
            4 years of experience with React, TypeScript and Next.js. I have
            shipped interactive 3D product experiences for Dell, Lenovo and
            McLaren, and now build design-system components for enterprise
            clients at Publicis Sapient.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="Experience"
              href="#Experience"
              smooth
              duration={500}
              className="group w-fit text-white px-6 py-3 flex items-center cursor-pointer rounded-md bg-gradient-to-r from-purple-700 to-orange-600 font-bold"
            >
              See my work
              <span className="group-hover:translate-x-1 duration-300">
                <FaArrowRight size={20} className="ml-2" />
              </span>
            </Link>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="w-fit text-white px-6 py-3 rounded-md border-2 border-gray-500 hover:border-orange-500 hover:text-orange-400 duration-200 font-bold"
            >
              Resume
            </a>
          </div>
        </div>

        <img
          src={Hero}
          alt="Prathamesh Bhalke"
          width="292"
          height="281"
          className="rounded-2xl w-48 sm:w-64 shrink-0"
        />
      </div>
    </div>
  );
};

export default Home;
