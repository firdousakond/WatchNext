import { colors, spacing } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function HomeHeader() {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.greeting}>{greeting()}</Text>
        <Text style={styles.brand}>Marquee</Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.iconButton}>
          <Ionicons name="search" size={22} color={colors.text} />
        </Pressable>
        <Pressable style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          <View style={styles.dot} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  greeting: { color: colors.textMuted, fontSize: 16 },
  brand: { color: colors.text, fontSize: 32, fontWeight: "800" },
  actions: { flexDirection: "row", gap: spacing.md },
  iconButton: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  dot: { position: "absolute", top: 12, right: 13, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.accent },
});
