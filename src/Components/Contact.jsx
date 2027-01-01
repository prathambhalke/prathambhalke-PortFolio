import React from "react";
import { socialLinks } from "../socialLinks";

const fieldClass =
  "w-full p-3 mt-1 mb-5 bg-transparent border-2 border-gray-500 rounded-md text-white focus:outline-none focus:border-orange-500";

const Contact = () => {
  return (
    <div
      name="Contact"
      className="w-full bg-gradient-to-b from-black to-gray-800 text-white py-24"
    >
      <div className="px-6 max-w-lg mx-auto">
        <h2 className="text-4xl font-bold inline border-b-4 border-gray-500">
          Contact
        </h2>

        <p className="mt-8 mb-6 text-lg text-gray-300">
          Send me a message, or email{" "}
          <a
            href="mailto:bhalkeprathamesh11@gmail.com"
            className="text-orange-400 underline underline-offset-4 break-words"
          >
            bhalkeprathamesh11@gmail.com
          </a>
        </p>

        <form
          action="https://getform.io/f/74887d40-7817-4562-9fff-f7bcebb5b9e0"
          method="POST"
        >
          <label htmlFor="name">Name</label>
          <input id="name" type="text" name="name" autoComplete="name" required className={fieldClass} />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" autoComplete="email" required className={fieldClass} />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="6" required className={fieldClass}></textarea>

          <button
            type="submit"
            className="text-white bg-gradient-to-r from-purple-700 to-orange-600 px-6 py-3 rounded-md hover:scale-105 duration-300 font-bold"
          >
            Send message
          </button>
        </form>

        <ul className="xl:hidden flex flex-wrap gap-3 mt-12">
          {socialLinks.map(({ name, Icon, color, link }) => (
            <li key={name}>
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className={`flex p-3 rounded-md text-white ${color}`}
              >
                <Icon size={28} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Contact;
