import type { TextInputProps } from "react-native";
import { StyleSheet, TextInput, View } from "react-native";
import { createTalaColors } from "../theme/colors";
import { talaTypography } from "../theme/typography";

type Props = TextInputProps & {
  left?: React.ReactNode;
};

export function TalaInput({ style, left, ...props }: Props) {
  const c = createTalaColors("light");

  return (
    <View
      style={[
        styles.wrap,
        { borderColor: c.border, backgroundColor: c.card },
      ]}
    >
      {left ? <View style={styles.left}>{left}</View> : null}
      <TextInput
        {...props}
        placeholderTextColor={c.mutedForeground}
        style={[styles.input, talaTypography.body, { color: c.foreground }, style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  left: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
});

