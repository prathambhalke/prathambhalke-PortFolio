import React from "react";
import blog1 from "../assets/blog-1.jpg";
import blog2 from "../assets/blog-2.jpg";

const blogs = [
  {
    title: "Nullish coalescing operator",
    image: blog1,
    link: "https://medium.com/@prathameshbhalke125/nullish-coalescing-operator-6cdfff384c57",
  },
  {
    title: "Currying in JavaScript",
    image: blog2,
    link: "https://medium.com/@prathameshbhalke125/currying-in-javascript-9be9dc23d57c",
  },
];

const Blogs = () => {
  return (
    <div
      name="Blogs"
      className="w-full py-24 bg-gradient-to-b from-gray-800 to-black text-white"
    >
      <div className="max-w-screen-lg px-6 lg:px-4 mx-auto">
        <h2 className="text-4xl font-bold inline border-b-4 border-gray-500">
          Blogs
        </h2>

        <div className="grid sm:grid-cols-2 gap-8 mt-14 max-w-3xl">
          {blogs.map(({ title, image, link }) => (
            <a
              key={title}
              href={link}
              target="_blank"
              rel="noreferrer"
              className="block shadow-md shadow-gray-600 rounded-lg overflow-hidden hover:text-orange-400 duration-200"
            >
              <img src={image} alt="" width="1024" height="635" loading="lazy" />
              <h3 className="text-xl font-bold p-5">{title}</h3>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
