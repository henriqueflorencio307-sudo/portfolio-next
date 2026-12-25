"use client";

import { icons } from "../../../utils/icons/tech-icons";
import { NewWindowIcon } from "../../../utils/icons/icons";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Project, projectIcons } from "./utils/content";
import { trackPointer } from "../../../utils/trackPointer";
import { SectionHeader } from "../sectionHeader";

// Column spans (out of 12) by project order; each row adds up to 12.
const spans = [
  "lg:col-span-7", "lg:col-span-5",
  "lg:col-span-5", "lg:col-span-7",
  "lg:col-span-6", "lg:col-span-6",
  "lg:col-span-7", "lg:col-span-5",
  "lg:col-span-4", "lg:col-span-4", "lg:col-span-4",
];

// The other YouTube videos were recorded in 4:3.
const widescreenVideos = ["e8CQXcSYPlo"];

export function Projects() {
  interface ProjectsTranslations {
    header: {
      main_header: string;
      sub_header: string;
    };
    projects: {
      link_text: string;
      cards: Project[];
    };
  }

  const { t } = useTranslation("global");
  const projectsTranslations = t("main.projects", {
    returnObjects: true,
  }) as ProjectsTranslations;

  const { link_text, cards } = projectsTranslations.projects;

  return (
    <section id="trabalhos" className="bg-base-100 py-24 lg:py-32">
      <div className="shell">
        <SectionHeader title={projectsTranslations.header.main_header}>
          <p className="opacity-75">{projectsTranslations.header.sub_header}</p>
        </SectionHeader>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {cards.map((project, i) => {
            const codigoYoutube = project.link.split("youtu.be/")[1];

            return (
              <article
                key={`trab-${i}`}
                onPointerMove={trackPointer}
                className={`spotlight reveal group flex flex-col !bg-base-200 ${spans[i] ?? "lg:col-span-4"}`}
              >
                <div
                  className={`relative overflow-hidden bg-base-300 md:aspect-auto ${codigoYoutube && !widescreenVideos.includes(codigoYoutube) ? "aspect-[4/3]" : "aspect-video"} ${i < 8 ? "md:h-64 xl:h-80" : "md:h-56"}`}
                >
                  {codigoYoutube ? (
                    <iframe
                      className="absolute inset-0 size-full"
                      loading="lazy"
                      src={`https://www.youtube-nocookie.com/embed/${codigoYoutube}`}
                      title={project.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <a href={project.link} target="_blank" tabIndex={-1} aria-hidden="true">
                      <Image
                        src={`/${project.thumbnail}`}
                        fill
                        sizes="(min-width: 1024px) 45rem, (min-width: 768px) 50vw, 100vw"
                        alt=""
                        className="project-shot object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                      />
                    </a>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h3 className="text-clamp-title font-bold leading-tight">
                    {project.title}
                  </h3>
                  <p className="mb-7 mt-3 max-w-prose leading-relaxed opacity-75">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                    <div className="flex items-center gap-3 text-primary">
                      {projectIcons[i]?.icons.map((Icon, j) => (
                        <Icon className="text-xl" key={`icon-${j}`} />
                      ))}
                    </div>
                    <div className="flex items-center gap-5 text-sm font-semibold">
                      {project.github && (
                        <a
                          href={project.github}
                          aria-label={`GitHub: ${project.title}`}
                          target="_blank"
                          className="nav-link flex items-center gap-2 py-1.5"
                        >
                          <icons.IconGithub className="text-lg" />
                          GitHub
                        </a>
                      )}
                      {!codigoYoutube && (
                        <a
                          href={project.link}
                          aria-label={`${link_text}: ${project.title}`}
                          target="_blank"
                          className="nav-link flex items-center gap-2 py-1.5"
                        >
                          <span className="first-letter:uppercase inline-block">{link_text}</span>
                          <NewWindowIcon className="!size-4 text-primary" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
