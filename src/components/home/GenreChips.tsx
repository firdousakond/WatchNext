import { colors, radius, spacing } from "@/constants/theme";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

type Props = { genres: string[]; selected: string; onSelect: (genre: string) => void };

export function GenreChips({ genres, selected, onSelect }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
      {genres.map((genre) => {
        const active = genre === selected;
        return (
          <Pressable key={genre} onPress={() => onSelect(genre)} style={[styles.chip, active && styles.chipActive]}>
            <Text style={[styles.text, active && styles.textActive]}>{genre}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  chip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border },
  chipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  text: { color: colors.text, fontSize: 16, fontWeight: "500" },
  textActive: { color: colors.accentText, fontWeight: "700" },
});
