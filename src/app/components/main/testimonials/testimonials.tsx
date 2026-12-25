"use client";

import { Options, Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";
import "@splidejs/splide/css/skyblue";
import { NextArrow } from "../../../utils/icons/icons";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { SectionHeader } from "../sectionHeader";

export function Testimonials() {
  const splideOptions: Options = {
    autoplay: true,
    focus: "center",
    drag: true,
    rewind: true,
    flickMaxPages: 1,
    pauseOnHover: true,
    interval: 4000,
    type: "fade",
  };

  interface TestimonialTranslation {
    testimonials: {
      name: string;
      title: string;
      profile: string;
      evaluation: string;
    }[];
    header: {
      main_header: string;
      sub_header: string;
    };
  }

  const { t } = useTranslation("global");
  const testimonialsTranslation = t("main.testimonials", {
    returnObjects: true,
  }) as TestimonialTranslation;

  return (
    <section id="avaliações" className="overflow-clip bg-base-300 py-24 lg:py-32">
      <div className="shell">
        <SectionHeader title={testimonialsTranslation.header.main_header}>
          <p className="opacity-75">{testimonialsTranslation.header.sub_header}</p>
        </SectionHeader>
        <Splide
          hasTrack={false}
          className="quotes reveal"
          aria-label={testimonialsTranslation.header.main_header}
          options={splideOptions}
        >
          <SplideTrack>
            {testimonialsTranslation.testimonials.map((testemunho, i) => {
              return (
                <SplideSlide key={i}>
                  <figure className="grid gap-8 lg:grid-cols-12">
                    <blockquote className="text-pretty text-clamp-quote font-medium leading-snug lg:order-2 lg:col-span-9">
                      {testemunho.evaluation}
                    </blockquote>
                    <figcaption className="flex items-center gap-4 self-start lg:col-span-3">
                      <Image
                        width={48}
                        height={48}
                        unoptimized
                        className="size-12 object-cover"
                        alt=""
                        src={
                          testemunho.profile ||
                          `https://ui-avatars.com/api/?background=1eb854&color=000&name=${testemunho.name}`
                        }
                      />
                      <div>
                        <p className="font-bold">{testemunho.name}</p>
                        <p className="text-sm opacity-75">{testemunho.title}</p>
                      </div>
                    </figcaption>
                  </figure>
                </SplideSlide>
              );
            })}
          </SplideTrack>
          <div className="splide__arrows">
            <button className="splide__arrow splide__arrow--prev">
              <NextArrow />
            </button>
            <button className="splide__arrow splide__arrow--next">
              <NextArrow />
            </button>
          </div>
        </Splide>
      </div>
    </section>
  );
}
