import { colors, spacing } from "@/constants/theme";
import type { Movie } from "@/data/movies";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Poster } from "./Poster";

const WIDTH = 140;
const HEIGHT = 200;

export function TopTenRow({ movies }: { movies: Movie[] }) {
  return (
    <FlatList
      horizontal
      data={movies}
      keyExtractor={(movie) => movie.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item, index }) => (
        <View style={styles.item}>
          <Text style={styles.rank}>{index + 1}</Text>
          <Poster color={item.posterColor} width={WIDTH} height={HEIGHT} style={styles.poster}>
            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          </Poster>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: spacing.lg, gap: spacing.lg },
  item: { flexDirection: "row", alignItems: "flex-end" },
  rank: { color: colors.border, fontSize: 120, fontWeight: "900", lineHeight: 120 },
  poster: { marginLeft: -24 },
  title: { position: "absolute", left: 10, right: 10, bottom: 12, color: colors.text, fontSize: 15, fontWeight: "700" },
});
