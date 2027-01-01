import React from "react";

// To show a demo button, add a `demoLink` to the project.
const projects = [
  {
    title: "Sharp Kitchen Online Showroom",
    label: "HMX Media",
    description:
      "An interactive 3D product showroom that runs in the browser on desktop and mobile, with a catalog served by a Node.js backend.",
    stack: "React, Redux, WebGL, Node.js, Express, MongoDB",
    caseStudyLink: "https://www.hmxmedia.com/case-studies/sharp-kitchen/",
  },
  {
    title: "Google Drive Clone",
    label: "Full stack",
    description:
      "A file manager with upload, sharing, sign-in and access permissions.",
    stack: "React, TypeScript, Node.js, Express, Multer",
    codeLink: "https://github.com/prathambhalke/Google-Drive-Clone",
  },
  {
    title: "Dev Spotter",
    label: "Frontend",
    description:
      "A GitHub profile finder built with the Next.js App Router and server-side rendering.",
    stack: "Next.js, TypeScript, React Query, Tailwind CSS",
    demoLink:
      "https://dev-spotter-git-master-prathameshbhalkes-projects.vercel.app",
    codeLink: "https://github.com/prathambhalke/dev-spotter",
  },
  {
    title: "Book-O-Pedia",
    label: "Full stack",
    description:
      "A library manager to add, edit and remove books, with a paginated table.",
    stack: "React, TypeScript, Node.js, Express, MongoDB",
    codeLink: "https://github.com/prathambhalke/Book-O-Pedia",
  },
];

const ProjectLink = ({ href, title, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={`${children}: ${title}`}
    className="font-bold underline underline-offset-4 decoration-orange-500 hover:text-orange-400 duration-200"
  >
    {children}
  </a>
);

const Projects = () => {
  return (
    <div
      name="Projects"
      className="w-full py-24 bg-gradient-to-b from-black to-gray-800 text-white"
    >
      <div className="max-w-screen-lg px-6 lg:px-4 mx-auto">
        <h2 className="text-4xl font-bold inline border-b-4 border-gray-500">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {projects.map(
            ({ title, label, description, stack, caseStudyLink, demoLink, codeLink }) => (
              <article
                key={title}
                className="flex flex-col shadow-md shadow-gray-600 rounded-lg p-6"
              >
                <p className="text-orange-400">{label}</p>
                <h3 className="text-2xl font-bold mt-1">{title}</h3>
                <p className="text-lg text-gray-300 mt-3">{description}</p>
                <p className="text-gray-400 mt-3 mb-6">{stack}</p>
                <div className="flex gap-6 mt-auto">
                  {caseStudyLink && (
                    <ProjectLink href={caseStudyLink} title={title}>
                      Case study
                    </ProjectLink>
                  )}
                  {demoLink && (
                    <ProjectLink href={demoLink} title={title}>
                      Demo
                    </ProjectLink>
                  )}
                  {codeLink && (
                    <ProjectLink href={codeLink} title={title}>
                      Code
                    </ProjectLink>
                  )}
                </div>
              </article>
            )
          )}
        </div>

        <p className="mt-10 text-lg text-gray-300">
          More on{" "}
          <ProjectLink
            href="https://github.com/prathambhalke?tab=repositories"
            title="all repositories"
          >
            GitHub
          </ProjectLink>
        </p>
      </div>
    </div>
  );
};

export default Projects;
