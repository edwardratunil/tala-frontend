import { talaFonts } from "./tokens";

export const talaTypography = {
  body: {
    fontFamily: talaFonts.productSans.regular,
  },
  heading: {
    fontFamily: talaFonts.productSans.bold,
  },
  brand: {
    fontFamily: talaFonts.google.ribeye,
  },
} as const;

