import React from "react";
import { FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiGit,
  SiJavascript,
  SiJest,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiRedux,
  SiStorybook,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "React", Icon: FaReact, color: "text-blue-400", shadow: "shadow-blue-500" },
  { name: "TypeScript", Icon: SiTypescript, color: "text-blue-500", shadow: "shadow-blue-500" },
  { name: "Next.js", Icon: SiNextdotjs, color: "text-gray-200", shadow: "shadow-gray-500" },
  { name: "JavaScript", Icon: SiJavascript, color: "text-yellow-500", shadow: "shadow-yellow-600" },
  { name: "Redux Toolkit", Icon: SiRedux, color: "text-purple-500", shadow: "shadow-purple-500" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-blue-400", shadow: "shadow-blue-500" },
  { name: "Storybook", Icon: SiStorybook, color: "text-pink-500", shadow: "shadow-pink-600" },
  { name: "Jest", Icon: SiJest, color: "text-red-500", shadow: "shadow-red-600" },
  { name: "Node.js", Icon: SiNodedotjs, color: "text-green-500", shadow: "shadow-green-500" },
  { name: "Express", Icon: SiExpress, color: "text-gray-300", shadow: "shadow-gray-500" },
  { name: "MongoDB", Icon: SiMongodb, color: "text-green-500", shadow: "shadow-green-500" },
  { name: "Git", Icon: SiGit, color: "text-orange-500", shadow: "shadow-orange-500" },
];

const more = [
  { label: "3D and real-time", items: "WebGL, WebXR, Canvas Rendering, Socket.io" },
  { label: "AI and conversational UI", items: "AI-assisted development (Claude), chatbot builder interfaces" },
  { label: "Also work with", items: "React Native, TanStack Query, MUI, SASS, React Testing Library, Firebase, SQL, Vite, Webpack, Figma" },
];

const Skills = () => {
  return (
    <div
      name="Skills"
      className="w-full py-24 bg-gradient-to-b from-gray-800 to-black text-white"
    >
      <div className="max-w-screen-lg px-6 lg:px-4 mx-auto">
        <h2 className="text-4xl font-bold inline border-b-4 border-gray-500">
          Skills
        </h2>

        <ul className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6 text-center mt-14">
          {skills.map(({ name, Icon, color, shadow }) => (
            <li
              key={name}
              className={`shadow-md hover:scale-105 duration-500 py-6 rounded-lg ${shadow}`}
            >
              <Icon size={56} className={`mx-auto ${color}`} aria-hidden="true" />
              <p className="mt-4">{name}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-14 space-y-4 text-lg">
          {more.map(({ label, items }) => (
            <div key={label} className="grid md:grid-cols-3 md:gap-8">
              <dt className="font-bold">{label}</dt>
              <dd className="md:col-span-2 text-gray-300">{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default Skills;
