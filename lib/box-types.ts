import type { BoxColors } from "@/components/app/art";

export const BOX_COLORS = {
  red: { body: "#C2233D", lid: "#D93A53", ribbon: "#F7BC3B" },
  green: { body: "#2B6B62", lid: "#3A8478", ribbon: "#F7BC3B" },
  white: { body: "#DCE6E1", lid: "#F1F5F2", ribbon: "#C2233D" },
} satisfies Record<string, BoxColors>;

export type BoxStyle = keyof typeof BOX_COLORS;
export const BOX_STYLES = Object.keys(BOX_COLORS) as BoxStyle[];

export type BoxView = {
  style: BoxStyle;
  message: string;
  isSender: boolean;
  guessed: boolean;
  guessesLeft: number;
  /** Null until guessed or Christmas. The sender always sees their own name. */
  sender: string | null;
};
