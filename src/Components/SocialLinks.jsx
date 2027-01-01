import React from "react";
import { socialLinks } from "../socialLinks";

const SocialLinks = () => {
  return (
    <ul className="hidden xl:block fixed top-[35%] left-0 z-10">
      {socialLinks.map(({ name, Icon, color, link }) => (
        <li key={name}>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className={`flex justify-between items-center w-36 py-3 px-3 text-white font-bold -translate-x-24 hover:translate-x-0 focus:translate-x-0 hover:rounded-r-md duration-500 ${color}`}
          >
            {name}
            <Icon size={28} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
