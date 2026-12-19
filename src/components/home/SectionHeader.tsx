import { colors, spacing } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = { title: string; onSeeAll?: () => void };

export function SectionHeader({ title, onSeeAll }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      <Pressable onPress={onSeeAll} hitSlop={8}>
        <Text style={styles.seeAll}>See all</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: spacing.lg },
  title: { color: colors.text, fontSize: 22, fontWeight: "700" },
  seeAll: { color: colors.accent, fontSize: 16, fontWeight: "600" },
});
