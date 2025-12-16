import axios from "axios";

export const fetchMatches = async () => {
  const response = await axios.get("/data/db.json");
  return response.data;
};

// search

export const filterMatchesBySearch = (matches, searchQuery) => {
  if (!searchQuery) return matches;

  const searchValue = searchQuery.trim().toLowerCase();
  if (!searchValue) return matches;

  return matches.filter((match) => {
    const home = (match.homeTeam ?? "").toLowerCase();
    const away = (match.awayTeam ?? "").toLowerCase();
    const pubName = (match.pub?.name ?? match.pub ?? "").toLowerCase();
    const pubArea = (match.pub?.area ?? "").toLowerCase();
    const host = (match.host ?? "").toLowerCase();

    return (
      home.includes(searchValue) ||
      away.includes(searchValue) ||
      pubName.includes(searchValue) ||
      pubArea.includes(searchValue) ||
      host.includes(searchValue)
    );
  });
};

// filter

export function filterMatchesByChip(matches, activeFilter) {
  if (!activeFilter || activeFilter === "all") return matches;

  switch (activeFilter) {
    case "premier-league":
      return matches.filter((m) => m.league === "premier-league");

    case "near-me": {
      const near = matches.filter((m) => (m.pub?.distanceKm ?? Infinity) <= 2);

      return near.sort(
        (a, b) =>
          (a.pub?.distanceKm ?? Infinity) - (b.pub?.distanceKm ?? Infinity)
      );
    }

    case "friends-only":
      return matches.filter((m) => Boolean(m.friendsGoing));

    case "trending":
      return matches.filter((m) => Boolean(m.isTrending));

    default:
      return matches;
  }
}
