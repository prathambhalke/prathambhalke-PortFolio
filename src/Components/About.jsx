import React from "react";

const About = () => {
  return (
    <div
      name="About"
      className="w-full bg-gradient-to-b py-24 from-gray-800 to-black text-white"
    >
      <div className="max-w-screen-lg px-6 lg:px-4 mx-auto">
        <h2 className="text-4xl font-bold inline border-b-4 border-gray-500">
          About
        </h2>

        <p className="text-xl leading-relaxed mt-14 max-w-3xl">
          I'm a frontend engineer who builds fast, accessible interfaces with{" "}
          <span className="text-orange-400">React, TypeScript and Next.js</span>
          . At HMX Media I worked on real-time{" "}
          <span className="text-orange-400">3D product experiences</span> that
          let people explore a product in the browser, on desktop and mobile.
        </p>

        <p className="text-xl leading-relaxed mt-8 max-w-3xl">
          Before that I built a drag-and-drop{" "}
          <span className="text-orange-400">conversational bot builder</span>{" "}
          for web, WhatsApp and Messenger. Today I work on reusable components
          tested with Jest and React Testing Library, and I use AI-assisted
          development with Claude.
        </p>
      </div>
    </div>
  );
};

export default About;
