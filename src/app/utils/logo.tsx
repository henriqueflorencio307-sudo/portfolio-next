import { IconInterface } from "./icons/icons";

export function Logo({ className = "" }: IconInterface) {
  return (
    <span
      className={`logo inline-block select-none whitespace-nowrap font-logo font-semibold italic leading-none tracking-tight ${className}`}
    >
      <span className="text-red-500">H</span>ennri
      <span className="text-red-500">D</span>ev
      <span
        aria-hidden="true"
        className="logo-cursor ml-[.08em] inline-block h-[.09em] w-[.4em] bg-[#1eb854]"
      />
    </span>
  );
}
