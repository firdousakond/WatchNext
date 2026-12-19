import { colors, radius, spacing } from "@/constants/theme";
import type { Movie } from "@/data/movies";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
  FlatList, NativeScrollEvent, NativeSyntheticEvent, Pressable, StyleSheet, Text, useWindowDimensions, View,
} from "react-native";
import { Poster } from "./Poster";

export function HeroCarousel({ movies }: { movies: Movie[] }) {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = screenWidth - spacing.lg * 2;
  const [page, setPage] = useState(0);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(e.nativeEvent.contentOffset.x / screenWidth));
  };

  return (
    <View>
      <FlatList
        horizontal
        pagingEnabled
        data={movies}
        keyExtractor={(movie) => movie.id}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        renderItem={({ item, index }) => (
          <View style={{ width: screenWidth, paddingHorizontal: spacing.lg }}>
            <Poster color={item.posterColor} width={cardWidth} height={cardWidth * 1.15} style={styles.card}>
              <View style={styles.pill}>
                <Ionicons name="trending-up" size={16} color={colors.accent} />
                <Text style={styles.pillText}>#{index + 1} trending movie this week</Text>
              </View>

              <View style={styles.info}>
                <View style={styles.metaRow}>
                  <Ionicons name="star" size={16} color={colors.accent} />
                  <Text style={styles.rating}>{item.rating.toFixed(1)}</Text>
                  <Text style={styles.meta}>
                    {[item.year, item.genres.join(", "), item.runtime].filter(Boolean).join(" · ")}
                  </Text>
                </View>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                {item.overview ? (
                  <Text style={styles.overview} numberOfLines={2}>{item.overview}</Text>
                ) : null}
                <View style={styles.buttons}>
                  <Pressable style={[styles.button, styles.primary]}>
                    <Ionicons name="information-circle-outline" size={20} color={colors.accentText} />
                    <Text style={styles.primaryText}>Details</Text>
                  </Pressable>
                  <Pressable style={[styles.button, styles.secondary]}>
                    <Ionicons name="add" size={20} color={colors.text} />
                    <Text style={styles.secondaryText}>Watchlist</Text>
                  </Pressable>
                </View>
              </View>
            </Poster>
          </View>
        )}
      />
      <View style={styles.dots}>
        {movies.map((movie, i) => (
          <View key={movie.id} style={[styles.dot, i === page && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg },
  pill: {
    position: "absolute", top: spacing.lg, left: spacing.lg,
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "rgba(0,0,0,0.45)", paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radius.pill,
  },
  pillText: { color: colors.accent, fontSize: 14, fontWeight: "700" },
  info: { position: "absolute", left: 20, right: 20, bottom: 24, gap: spacing.sm },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  rating: { color: colors.accent, fontSize: 16, fontWeight: "700" },
  meta: { color: "rgba(255,255,255,0.8)", fontSize: 15 },
  title: { color: colors.text, fontSize: 36, fontWeight: "800" },
  overview: { color: "rgba(255,255,255,0.85)", fontSize: 16, lineHeight: 22 },
  buttons: { flexDirection: "row", gap: spacing.md, marginTop: spacing.sm },
  button: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm, height: 52, borderRadius: radius.pill },
  primary: { backgroundColor: colors.accent },
  secondary: { borderWidth: 1, borderColor: "rgba(255,255,255,0.25)", backgroundColor: "rgba(0,0,0,0.3)" },
  primaryText: { color: colors.accentText, fontSize: 17, fontWeight: "700" },
  secondaryText: { color: colors.text, fontSize: 17, fontWeight: "700" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, marginTop: spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  dotActive: { width: 20, backgroundColor: colors.accent },
});
