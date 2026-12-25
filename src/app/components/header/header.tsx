"use client";

import { Logo } from "../../utils/logo";
import { Themes } from "../../utils/icons/icons";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { useRef } from "react";

export function HeaderComponent() {
  const { t, i18n } = useTranslation("global");
  const navItems = t("header.sections", { returnObjects: true }) as NavItem[];
  const drawerRef = useRef<HTMLInputElement>(null);

  function closeDrawer() {
    if (drawerRef.current) drawerRef.current.checked = false;
  }

  const langs = [
    { url: "/images/languages/espanha.png", name: "es", label: "Español" },
    { url: "/images/languages/reino-unido.png", name: "en", label: "English" },
    { url: "/images/languages/brasil.png", name: "pt", label: "Português" },
  ];

  return (
    <section className="z-20 drawer text-base-content">
      <input
        id="my-drawer-3"
        type="checkbox"
        className="drawer-toggle"
        ref={drawerRef}
      />
      <div className="drawer-content flex flex-col">
        <div className="site-header fixed inset-x-0 top-0">
          <div className="shell relative flex h-16 items-center justify-between">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="my-drawer-3"
                aria-label="open sidebar"
                className="drawer-button btn btn-square btn-ghost -ml-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block w-6 h-6 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            <Logo className="absolute left-1/2 -translate-x-1/2 text-2xl max-[359px]:text-lg lg:static lg:translate-x-0" />
            <nav className="hidden lg:block">
              <ul className="flex gap-8">
                {navItems.map((item, i) => {
                  return (
                    <li key={i}>
                      <a
                        className="nav-link py-2 text-sm font-medium text-base-content/75"
                        href={item.link}
                      >
                        {item.nome}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex items-center gap-1 md:gap-3">
              <Themes />
              <div className="dropdown dropdown-end">
                <button
                  tabIndex={0}
                  role="button"
                  aria-label={langs.find((lang) => lang.name === i18n.language)?.label}
                  className="btn btn-square btn-ghost"
                >
                  {langs.map(
                    (lang, i) =>
                      i18n.language === lang.name && (
                        <Image
                          src={lang.url as string}
                          alt={lang.label}
                          className="mx-auto"
                          width={26}
                          height={26}
                          key={i}
                        />
                      ),
                  )}
                </button>
                <ul
                  tabIndex={-1}
                  className="menu dropdown-content mt-2 border border-base-content/10 bg-base-100 shadow-lg"
                >
                  {langs.map((lang, i) => {
                    if (lang.name === i18n.language) return;
                    return (
                      <li key={i}>
                        <a href={`/${lang.name}`} hrefLang={lang.name} className="p-2">
                          <Image
                            width={24}
                            height={24}
                            src={lang.url as string}
                            alt={lang.label}
                            className="size-6 max-w-none rounded-full"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-primary" />
        </div>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-3"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu p-4 w-80 min-h-full bg-base-200">
          <Logo className="px-4 py-6 text-3xl" />
          {navItems.map((item, i) => {
            return (
              <li key={i}>
                <a
                  className="rounded-none py-3 text-lg font-medium"
                  href={item.link}
                  onClick={closeDrawer}
                >
                  {item.nome}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
