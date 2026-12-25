import { PointerEvent } from "react";

/** Exposes the pointer position (0 to 1) to CSS as --mx and --my. */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", String((event.clientX - left) / width));
  event.currentTarget.style.setProperty("--my", String((event.clientY - top) / height));
}
