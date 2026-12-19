import { radius } from "@/constants/theme";
import type { ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  color: string;
  width: number;
  height: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function Poster({ color, width, height, style, children }: Props) {
  const sun = Math.min(width, height) * 0.45;
  return (
    <View style={[styles.poster, { backgroundColor: color, width, height }, style]}>
      <View
        style={[
          styles.sun,
          { width: sun, height: sun, borderRadius: sun / 2, top: height * 0.12, left: (width - sun) / 2 },
        ]}
      />
      <View style={styles.shade} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  poster: { borderRadius: radius.md, overflow: "hidden" },
  sun: { position: "absolute", backgroundColor: "rgba(255,255,255,0.55)" },
  shade: { position: "absolute", left: 0, right: 0, bottom: 0, height: "55%", backgroundColor: "rgba(0,0,0,0.35)" },
});
