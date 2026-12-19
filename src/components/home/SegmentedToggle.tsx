import { colors, radius, spacing } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type MediaType = "movies" | "tv";

const options: { key: MediaType; label: string }[] = [
  { key: "movies", label: "Movies" },
  { key: "tv", label: "TV series" },
];

type Props = { value: MediaType; onChange: (value: MediaType) => void };

export function SegmentedToggle({ value, onChange }: Props) {
  return (
    <View style={styles.track}>
      {options.map((option) => {
        const active = option.key === value;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            style={[styles.segment, active && styles.segmentActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: "row", backgroundColor: colors.surface, borderRadius: radius.md, padding: 4, marginHorizontal: spacing.lg },
  segment: { flex: 1, alignItems: "center", paddingVertical: spacing.md, borderRadius: radius.sm },
  segmentActive: { backgroundColor: colors.text },
  label: { color: colors.textMuted, fontSize: 16, fontWeight: "600" },
  labelActive: { color: colors.background },
});
