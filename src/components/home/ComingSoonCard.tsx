import { colors, radius, spacing } from "@/constants/theme";
import type { Movie } from "@/data/movies";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Poster } from "./Poster";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

type Props = { movie: Movie; width: number };

export function ComingSoonCard({ movie, width }: Props) {
  // Split the string by hand: new Date("2027-01-09") is UTC and can show the 8th in some time zones
  const [, month, day] = (movie.releaseDate ?? "").split("-").map(Number);

  return (
    <View style={{ width }}>
      <Poster color={movie.posterColor} width={width} height={width * 0.55}>
        {movie.releaseDate ? (
          <View style={styles.date}>
            <Text style={styles.month}>{MONTHS[month - 1]}</Text>
            <Text style={styles.day}>{day}</Text>
          </View>
        ) : null}
        <View style={styles.play}>
          <Ionicons name="play" size={18} color={colors.text} />
        </View>
      </Poster>
      <View style={styles.footer}>
        <View style={styles.footerText}>
          <Text style={styles.title} numberOfLines={1}>{movie.title}</Text>
          <Text style={styles.meta}>In cinemas · {movie.genres[0]}</Text>
        </View>
        <Pressable style={styles.bell}>
          <Ionicons name="notifications-outline" size={20} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  date: { position: "absolute", top: spacing.md, left: spacing.md, backgroundColor: colors.text, borderRadius: radius.sm, paddingHorizontal: spacing.md, paddingVertical: 6, alignItems: "center" },
  month: { color: colors.background, fontSize: 13, fontWeight: "700" },
  day: { color: colors.background, fontSize: 24, fontWeight: "800", lineHeight: 26 },
  play: { position: "absolute", right: spacing.md, bottom: spacing.md, width: 44, height: 44, borderRadius: 22, backgroundColor: "rgba(0,0,0,0.6)", alignItems: "center", justifyContent: "center" },
  footer: { flexDirection: "row", alignItems: "center", marginTop: spacing.md, gap: spacing.md },
  footerText: { flex: 1 },
  title: { color: colors.text, fontSize: 18, fontWeight: "700" },
  meta: { color: colors.textMuted, fontSize: 14, marginTop: 2 },
  bell: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
});
