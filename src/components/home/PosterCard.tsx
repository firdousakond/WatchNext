import { colors, radius, spacing } from "@/constants/theme";
import type { Movie } from "@/data/movies";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { Poster } from "./Poster";

const WIDTH = 150;
const HEIGHT = 225;

export function PosterCard({ movie }: { movie: Movie }) {
  return (
    <View style={{ width: WIDTH }}>
      <Poster color={movie.posterColor} width={WIDTH} height={HEIGHT}>
        <View style={styles.badge}>
          <Ionicons name="star" size={12} color={colors.accent} />
          <Text style={styles.badgeText}>{movie.rating.toFixed(1)}</Text>
        </View>
      </Poster>
      <Text style={styles.title} numberOfLines={1}>{movie.title}</Text>
      <Text style={styles.meta}>{movie.year} · {movie.genres[0]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute", top: spacing.sm, left: spacing.sm,
    flexDirection: "row", alignItems: "center", gap: spacing.xs,
    backgroundColor: "rgba(0,0,0,0.5)", paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  badgeText: { color: colors.accent, fontSize: 13, fontWeight: "700" },
  title: { color: colors.text, fontSize: 16, fontWeight: "700", marginTop: spacing.sm },
  meta: { color: colors.textMuted, fontSize: 14, marginTop: 2 },
});
