import React from "react";
import ProjectCard from "./ProjectCard";

const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${path}.svg`;
const lucide = (name) => `https://cdn.jsdelivr.net/npm/lucide-static@0.469.0/icons/${name}.svg`;

// Add `link: "https://..."` to any project to show "View project".
const projectsData = [
  { id: 1, title: "React Portfolio Website",link:"https://himanshumahaseth.com.np", description: "A responsive personal portfolio that presents my skills and work.", icon: devicon("react/react-original") },
  { id: 2, title: "Studio app",link:"https://studio.himanshumahaseth.com.np", description: "An online studio app with  booking session with all assining professional assingments.", icon: devicon("nextjs/nextjs-original") },
  { id: 3, title: "REST API Backend", description: "A secure server with user accounts and data management.", icon: devicon("nodejs/nodejs-original") },
  { id: 4, title: "Poetry WebApp", link:"https://poetrystream.rohitj.com.np/",description: "An poetry sharing platform all automade with like and share with minimal designe ui. ", icon: "/images/poetry.png", },
  { id: 5, title: "Brand Identity", description: "Logo, colours and typography for a consistent brand.", icon: devicon("illustrator/illustrator-plain") },
  { id: 6, title: "Social Media Designs", description: "Matching posts, banners and story graphics.", icon: devicon("photoshop/photoshop-original") },
  { id: 7, title: "UI/UX Design", description: "Clean wireframes and prototypes for web and mobile.", icon: devicon("figma/figma-original") },
  { id: 8, title: "Promo Video Editing", description: "Clean cuts, titles, colour grading and sound.", icon: devicon("premierepro/premierepro-original") },
  { id: 9, title: "Cinematography", description: "Shoots focused on lighting, framing and storytelling.", icon: lucide("clapperboard") },
  { id: 10, title: "Photography", description: "Portrait, product and street photographs.", icon: lucide("camera") },
];

const ProjectSection = () => (
  <section id="projects" className="scroll-mt-24 overflow-x-clip px-4 py-12 sm:px-6 lg:px-8">
    <h2 data-aos="zoom-out-down" className="mb-10 text-center text-3xl font-bold text-white md:text-5xl">
      My Projects
    </h2>
    <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5">
      {projectsData.map(({ id, ...project }) => (
        <div key={id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
          <ProjectCard {...project} />
        </div>
      ))}
    </div>
  </section>
);

export default ProjectSection;