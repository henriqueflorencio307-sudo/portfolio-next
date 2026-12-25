"use client";

import {
  BackendIcon,
  FrontendIcon,
  OtherToolsIcons,
} from "../../../utils/icons/icons";
import { icons } from "../../../utils/icons/tech-icons";
import { trackPointer } from "../../../utils/trackPointer";
import { SectionHeader } from "../sectionHeader";
import { useTranslation } from "react-i18next";

export function Experiencia() {
  interface ServicesTranstalation {
    header: {
      left_header: string;
      right_header: {
        main_header: string;
        sub_header: string;
      };
    };
    services: {
      header: string;
      description: string;
    }[];
  }

  const { t } = useTranslation("global");
  const experienceTranslation = t("main.experience", {
    returnObjects: true,
  }) as ServicesTranstalation;
  const servicos = [
    {
      span: "lg:col-span-7",
      Icon: FrontendIcon,
      tecnologies: [
        icons.IconHtml5,
        icons.IconReact,
        icons.IconRedux,
        icons.IconJavascript,
        icons.IconCss3,
        icons.IconSass,
        icons.IconWordpress,
        icons.IconTailwindcss,
      ],
    },
    {
      span: "lg:col-span-5",
      Icon: BackendIcon,
      tecnologies: [
        icons.IconNestjs,
        icons.IconMysql,
        icons.IconMongodb,
        icons.IconExpress,
        icons.IconSwagger,
        icons.IconCSharp,
        icons.IconDotNet,
        icons.IconJava,
        icons.IconSpring,
      ],
    },
    {
      span: "lg:col-span-12 lg:flex-row lg:items-center",
      Icon: OtherToolsIcons,
      tecnologies: [
        icons.IconAmazonWebServices,
        icons.IconDocker,
        icons.IconGithub,
        icons.IconGoogle,
        icons.IconHeroku,
        icons.IconStripe,
        icons.IconVercel,
      ],
    },
  ];

  return (
    <section id="servicos" className="bg-base-200 py-24 lg:py-32">
      <div className="shell">
        <SectionHeader title={experienceTranslation.header.right_header.main_header}>
          <p className="font-semibold">{experienceTranslation.header.left_header}</p>
          <p className="mt-2 opacity-75">
            {experienceTranslation.header.right_header.sub_header}
          </p>
        </SectionHeader>
        <div className="grid gap-4 lg:grid-cols-12">
          {experienceTranslation.services.map((servico, i) => {
            const { Icon, span, tecnologies } = servicos[i];
            return (
              <div
                key={`exp-${i}`}
                onPointerMove={trackPointer}
                className={`spotlight reveal flex flex-col justify-between gap-10 p-6 sm:p-9 ${span}`}
              >
                <div className="max-w-md">
                  <h3 className="flex items-center gap-3 text-clamp-title font-bold">
                    <Icon className="size-8 text-primary" />
                    {servico.header}
                  </h3>
                  <p className="mt-4 leading-relaxed opacity-80">
                    {servico.description}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {tecnologies.map((TechIcon, i) => (
                    <li
                      key={i}
                      className="group/tech relative grid size-14 place-items-center border border-base-content/10 bg-base-200 text-3xl transition-colors duration-300 hover:bg-white"
                    >
                      <TechIcon className="transition-opacity duration-300 group-hover/tech:opacity-0" />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 grid scale-75 place-items-center text-neutral-900 opacity-0 transition duration-300 group-hover/tech:scale-110 group-hover/tech:opacity-100"
                      >
                        <TechIcon colored />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
