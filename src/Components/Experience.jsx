import React from "react";

const jobs = [
  {
    company: "Publicis Sapient",
    role: "Experience Engineer L2",
    period: "May 2025 – Present",
    points: [
      "Build and ship front-end features for enterprise clients with React, TypeScript and Next.js.",
      "Develop accessible components and design-system primitives in Storybook, with Jest and React Testing Library coverage that helped cut defects by 25%.",
      "Optimize bundle size and rendering, and work with backend, QA and product teams on API integration and releases.",
    ],
  },
  {
    company: "HMX Media",
    role: "Front End Developer",
    period: "Aug 2023 – Apr 2025",
    points: [
      "Built real-time 3D product experiences for Dell, Lenovo, Royal Enfield, Sharp and McLaren, on web and mobile.",
      "Created a localization tool that automated product callout translations and cut manual JSON entry time by 40%.",
      "Implemented WCAG-compliant interfaces with keyboard navigation and screen-reader support.",
      "Led code reviews, helping lower post-release defects by 20%.",
    ],
  },
  {
    company: "Chat 360",
    role: "React.js Developer",
    period: "Jan 2023 – Jul 2023",
    points: [
      "Built a drag-and-drop conversational bot builder for web, WhatsApp and Messenger, increasing user engagement by 20%.",
      "Delivered 25+ reusable, responsive components with React, TypeScript and Tailwind CSS.",
      "Integrated real-time messaging with Socket.io.",
    ],
  },
];

const Experience = () => {
  return (
    <div
      name="Experience"
      className="w-full py-24 bg-gradient-to-b from-black to-gray-800 text-white"
    >
      <div className="max-w-screen-lg px-6 lg:px-4 mx-auto">
        <h2 className="text-4xl font-bold inline border-b-4 border-gray-500">
          Experience
        </h2>

        <ol className="mt-14 space-y-12">
          {jobs.map(({ company, role, period, points }) => (
            <li key={company} className="grid md:grid-cols-3 gap-4 md:gap-8">
              <div>
                <h3 className="text-2xl font-bold">{company}</h3>
                <p className="text-orange-400 mt-1">{role}</p>
                <p className="text-gray-400 mt-1">{period}</p>
              </div>
              <ul className="md:col-span-2 list-disc pl-5 space-y-3 text-lg text-gray-300">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Experience;
