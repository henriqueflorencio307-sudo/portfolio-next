"use client";

import { DownloadIcon } from "../../../utils/icons/icons";
import { trackPointer } from "../../../utils/trackPointer";
import { ReactTyped } from "react-typed";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import Link from "next/link";
import { CSSProperties } from "react";

const NAME = "Henrique Florencio";

const deck = [
  {
    src: "/images/projects/hevor.png",
    className: "right-0 top-0 w-[70%] aspect-[16/10]",
    style: { "--z": "-90px", "--from": "-20%, 40%" },
  },
  {
    src: "/images/projects/mythrune.png",
    className: "left-[14%] top-[22%] w-[70%] aspect-[16/10] [animation-delay:.12s]",
    style: { "--z": "0px", "--from": "0%, 15%" },
  },
  {
    src: "/images/projects/olhoNaCota.png",
    className: "bottom-0 left-0 w-[72%] aspect-[16/9] [animation-delay:.24s]",
    style: { "--z": "90px", "--from": "18%, -25%" },
  },
];

export function Intro() {
  interface introTranslation {
    greetings: string;
    typing_values: string[];
    description: string;
    contact: string;
  }

  const { t, i18n } = useTranslation("global");
  const introTranslation = t("main.intro", {
    returnObjects: true,
  }) as introTranslation;

  // "Olá! meu nome é Henrique Florencio! Sou" -> greeting, "!" (kept with the name), "Sou"
  const [greeting, rest] = introTranslation.greetings.split(NAME);
  const [, punctuation, lead] = rest.match(/^(\W*)(.*)$/)!;
  const mainRole = introTranslation.typing_values.at(-1);

  const curriculo =
    i18n.language === "pt"
      ? "/curriculos/curriculo-br.pdf"
      : "/curriculos/curriculo-en.pdf";

  return (
    <section
      id="eu"
      onPointerMove={trackPointer}
      className="relative overflow-clip bg-base-200"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(45rem_32rem_at_80%_45%,oklch(var(--a)/.2),transparent)]"
      />
      <div className="shell relative grid items-center gap-14 pb-20 pt-32 lg:min-h-[min(100svh,56rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-16 lg:pt-28">
        <div className="enter">
          <h1>
            <span className="block text-clamp-title font-medium">{greeting}</span>
            <span className="display mt-3 block text-clamp-hero">
              {NAME}
              {punctuation.trim()}
            </span>{" "}
            <span className="mt-6 block text-clamp-subtitle opacity-75">
              {lead} <span className="sr-only">{mainRole}</span>
            </span>
          </h1>
          <div
            aria-hidden="true"
            className="min-h-[1.5em] whitespace-nowrap font-mono text-[clamp(.95rem,2.2vw,1.6rem)] font-bold text-primary"
          >
            <ReactTyped
              className="motion-reduce:hidden"
              strings={introTranslation.typing_values}
              typeSpeed={40}
              backSpeed={50}
              backDelay={2000}
              cursorChar="_"
              loop
              loopCount={3}
            />
            <span className="hidden motion-reduce:inline">{mainRole}</span>
          </div>
          <p className="mt-6 max-w-xl text-clamp-subtitle leading-relaxed opacity-80">
            {introTranslation.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#action" className="btn btn-primary rounded-none px-8">
              {introTranslation.contact}
            </a>
            <Link
              download
              target="_blank"
              href={curriculo}
              className="group btn btn-outline rounded-none"
            >
              <DownloadIcon className="transition-transform group-hover:translate-y-0.5" />
              Download CV
            </Link>
          </div>
        </div>
        <div aria-hidden="true" className="deck mx-auto w-full max-w-xl px-3 lg:max-w-none lg:pr-8">
          <div className="deck-scroll">
            <div className="deck-tilt relative aspect-[6/5]">
              {deck.map((card) => (
                <div
                  key={card.src}
                  className={`deck-card ${card.className}`}
                  style={card.style as CSSProperties}
                >
                  <Image
                    src={card.src}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 30rem, 70vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
