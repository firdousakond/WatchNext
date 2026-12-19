export type Movie = {
    id: string;
    title: string;
    year: number;
    genres: string[];
    rating: number;
    runtime?: string;      // "2h 11m"
    overview?: string;
    posterColor: string;   // stand-in for artwork until you have real images
    releaseDate?: string;  // for Coming soon, e.g. "2027-01-09"
};

export const trending: Movie[] = [
    { id: "neon-harbor", title: "Neon Harbor", year: 2026, genres: ["Sci-fi", "Thriller"], rating: 8.4, runtime: "2h 11m", overview: "A dock worker finds a map that leads to the city nobody remembers building.", posterColor: "#5B2A7A" },
    { id: "iron-tide", title: "Iron Tide", year: 2026, genres: ["Action"], rating: 7.6, runtime: "2h 04m", overview: "A salvage crew races a storm to reach a sunken warship first.", posterColor: "#7A3A1A" }, // made up
    { id: "paper-crowns", title: "Paper Crowns", year: 2025, genres: ["Comedy"], rating: 7.2, runtime: "1h 42m", overview: "Two rival party planners are booked for the same royal wedding.", posterColor: "#8A2A4A" }, // made up
    { id: "glass-mountain", title: "Glass Mountain", year: 2026, genres: ["Adventure"], rating: 7.9, runtime: "1h 58m", overview: "A climber chases a peak that only appears once a decade.", posterColor: "#2B4A9A" },
    { id: "northbound", title: "Northbound", year: 2025, genres: ["Drama"], rating: 8.1, runtime: "2h 02m", overview: "A family drives north to scatter ashes and finds old secrets.", posterColor: "#5A2A8A" },
];

export const topToday: Movie[] = [
    { id: "quiet-orbit", title: "The Quiet Orbit", year: 2026, genres: ["Sci-fi"], rating: 8.0, posterColor: "#1F6F6A" },
    { id: "last-light-express", title: "Last Light Express", year: 2026, genres: ["Thriller"], rating: 7.8, posterColor: "#8A3B22" },
    { id: "ember-line", title: "Ember Line", year: 2026, genres: ["Action"], rating: 7.5, posterColor: "#2B4A9A" }, // made up (mockup shows "Em…")
    { id: "paper-crowns-top", title: "Paper Crowns", year: 2025, genres: ["Comedy"], rating: 7.2, posterColor: "#8A2A4A" }, // made up
    { id: "iron-tide-top", title: "Iron Tide", year: 2026, genres: ["Action"], rating: 7.6, posterColor: "#7A3A1A" }, // made up
];

export const popular: Movie[] = [
    { id: "glass-mountain-pop", title: "Glass Mountain", year: 2026, genres: ["Adventure"], rating: 7.9, posterColor: "#2B4A9A" },
    { id: "velvet-static", title: "Velvet Static", year: 2026, genres: ["Romance"], rating: 7.4, posterColor: "#7A6A1E" },
    { id: "northbound-pop", title: "Northbound", year: 2025, genres: ["Drama"], rating: 8.1, posterColor: "#5A2A8A" },
    { id: "iron-tide-pop", title: "Iron Tide", year: 2026, genres: ["Action"], rating: 7.6, posterColor: "#7A3A1A" }, // made up
    { id: "paper-crowns-pop", title: "Paper Crowns", year: 2025, genres: ["Comedy"], rating: 7.2, posterColor: "#8A2A4A" }, // made up
];

export const comingSoon: Movie[] = [
    { id: "sixth-lantern", title: "The Sixth Lantern", year: 2027, genres: ["Fantasy"], rating: 0, posterColor: "#5B2A8A", releaseDate: "2027-01-09" },
    { id: "undertow", title: "Undertow", year: 2027, genres: ["Thriller"], rating: 0, posterColor: "#1F5A3A", releaseDate: "2027-01-23" },
];

export const genres = ["All", "Action", "Comedy", "Drama", "Sci-fi", "Thriller"];
