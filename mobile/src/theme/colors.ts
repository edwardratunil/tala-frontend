import { formatHex, parse } from "culori";
import { talaOklch } from "./tokens";

function hex(color: string) {
  const parsed = parse(color);
  if (!parsed) return "#000000";
  return formatHex(parsed);
}

export type TalaThemeMode = "light" | "dark";

export function createTalaColors(mode: TalaThemeMode) {
  const t = mode === "dark" ? talaOklch.dark : talaOklch.light;

  return {
    background: hex(t.background),
    foreground: hex(t.foreground),
    card: hex(t.card),
    cardForeground: hex(t.cardForeground),
    primary: hex(t.primary),
    primaryForeground: hex(t.primaryForeground),
    secondary: hex(t.secondary),
    secondaryForeground: hex(t.secondaryForeground),
    muted: hex(t.muted),
    mutedForeground: hex(t.mutedForeground),
    border: hex(t.border),
    input: hex(t.input),
    ring: hex(t.ring),
    sidebar: hex(t.sidebar),
    sidebarForeground: hex(t.sidebarForeground),
    sidebarPrimary: hex(t.sidebarPrimary),
  } as const;
}
