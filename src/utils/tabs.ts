import type { KeyboardEvent } from "react";

export function handleTabKeyDown<T extends string>(
  event: KeyboardEvent<HTMLElement>,
  items: readonly T[],
  current: T,
  onSelect: (next: T) => void,
  idPrefix: string
) {
  const index = items.indexOf(current);
  if (index === -1) return;

  let nextIndex: number | null = null;
  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      nextIndex = (index + 1) % items.length;
      break;
    case "ArrowLeft":
    case "ArrowUp":
      nextIndex = (index - 1 + items.length) % items.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = items.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  const nextItem = items[nextIndex];
  onSelect(nextItem);
  const el = document.getElementById(`${idPrefix}-${nextItem}`);
  el?.focus();
}
