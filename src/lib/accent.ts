/** Maps an accent name to static Tailwind classes (kept literal so Tailwind can detect them). */
export type Accent = "plum" | "terracotta" | "sage";

export const accentClasses: Record<
  Accent,
  { text: string; bg: string; soft: string; border: string; ring: string; hoverBorder: string }
> = {
  plum: {
    text: "text-plum",
    bg: "bg-plum",
    soft: "bg-plum-soft",
    border: "border-plum/25",
    ring: "ring-plum/20",
    hoverBorder: "hover:border-plum/40",
  },
  terracotta: {
    text: "text-terracotta",
    bg: "bg-terracotta",
    soft: "bg-terracotta-soft",
    border: "border-terracotta/25",
    ring: "ring-terracotta/20",
    hoverBorder: "hover:border-terracotta/40",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage-soft",
    border: "border-sage/25",
    ring: "ring-sage/20",
    hoverBorder: "hover:border-sage/40",
  },
};
