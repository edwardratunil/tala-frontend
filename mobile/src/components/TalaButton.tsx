import type { PressableProps } from "react-native";
import { ActivityIndicator, Pressable, StyleSheet, ViewStyle } from "react-native";
import { createTalaColors } from "../theme/colors";
import { TalaText } from "./TalaText";

type Props = PressableProps & {
  title: string;
  loading?: boolean;
  variant?: "primary" | "secondary";
  style?: ViewStyle;
};

export function TalaButton({
  title,
  loading,
  disabled,
  variant = "primary",
  style,
  ...props
}: Props) {
  const c = createTalaColors("light");
  const bg = variant === "primary" ? "#facc15" : c.secondary; // tailwind yellow-400 vibe
  const fg = variant === "primary" ? "#0b1f3b" : c.foreground;

  return (
    <Pressable
      {...props}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, opacity: pressed ? 0.9 : 1 },
        (disabled || loading) ? { opacity: 0.6 } : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <TalaText variant="heading" style={{ color: fg, fontSize: 16 }}>
          {title}
        </TalaText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: "100%",
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});

