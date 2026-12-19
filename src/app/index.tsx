import { ComingSoonCard } from "@/components/home/ComingSoonCard";
import { GenreChips } from "@/components/home/GenreChips";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { HomeHeader } from "@/components/home/HomeHeader";
import { PosterCard } from "@/components/home/PosterCard";
import { SectionHeader } from "@/components/home/SectionHeader";
import { MediaType, SegmentedToggle } from "@/components/home/SegmentedToggle";
import { TopTenRow } from "@/components/home/TopTenRow";
import { colors, spacing } from "@/constants/theme";
import { comingSoon, genres, popular, topToday, trending } from "@/data/movies";
import { useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const [mediaType, setMediaType] = useState<MediaType>("movies");
  const [genre, setGenre] = useState("All");
  const { width } = useWindowDimensions();

  const popularForGenre = genre === "All" ? popular : popular.filter((m) => m.genres.includes(genre));

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <HomeHeader />
        <SegmentedToggle value={mediaType} onChange={setMediaType} />
        <HeroCarousel movies={trending} />
        <GenreChips genres={genres} selected={genre} onSelect={setGenre} />

        <View style={styles.section}>
          <SectionHeader title="Top 5 movies today" />
          <TopTenRow movies={topToday} />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Popular" />
          <FlatList
            horizontal
            data={popularForGenre}
            keyExtractor={(m) => m.id}
            renderItem={({ item }) => <PosterCard movie={item} />}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.row}
            ListEmptyComponent={<Text style={styles.empty}>No {genre} movies yet</Text>}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Coming soon" />
          <FlatList
            horizontal
            data={comingSoon}
            keyExtractor={(m) => m.id}
            renderItem={({ item }) => <ComingSoonCard movie={item} width={width * 0.72} />}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.row}
          />
        </View>

        <Text style={styles.footer}>Titles and artwork are placeholders.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 120, gap: spacing.xl },
  section: { gap: spacing.md },
  row: { paddingHorizontal: spacing.lg, gap: spacing.md },
  empty: { color: colors.textMuted, fontSize: 15 },
  footer: { color: colors.textMuted, fontSize: 13, textAlign: "center" },
});
