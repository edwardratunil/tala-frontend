import type { TextProps } from "react-native";
import { Text } from "react-native";
import { talaTypography } from "../theme/typography";

type Props = TextProps & {
  variant?: "body" | "heading" | "brand";
};

export function TalaText({ variant = "body", style, ...props }: Props) {
  const base =
    variant === "heading"
      ? talaTypography.heading
      : variant === "brand"
        ? talaTypography.brand
        : talaTypography.body;

  return <Text {...props} style={[base, style]} />;
}

