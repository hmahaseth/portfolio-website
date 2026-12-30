import React from "react";

const ProjectCard = ({ icon, title, description, link }) => (
  <div data-aos="zoom-in-up" className="h-full">
    <article className="flex h-full flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-colors duration-300 hover:border-white/25">
      {/* Light tile keeps dark logos visible on the dark page */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/90">
        <img src={icon} alt="" width="32" height="32" loading="lazy" decoding="async" className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="mt-auto pt-4 text-sm text-white underline underline-offset-4">
          View project
        </a>
      )}
    </article>
  </div>
);

export default ProjectCard;