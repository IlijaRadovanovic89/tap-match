import "@styles/Feed.css";
import { useQuery } from "@tanstack/react-query";

import FilterBar from "@components/FilterBar";
import MatchCard from "@components/MatchCard";
import UpcomingMatches from "@components/UpcomingMatches";
import NearbyPubs from "@components/NearbyPubs";

import { fetchMatches } from "@helpers/api";
import { filterMatchesBySearch, filterMatchesByChip } from "../helpers/api";

const Feed = ({ searchQuery, activeFilter, onFilterChange }) => {
  const { data, isPending, error } = useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
  });

  const matches = Array.isArray(data) ? data : [];

  const afterSearch = filterMatchesBySearch(matches, searchQuery);
  const filteredMatches = filterMatchesByChip(afterSearch, activeFilter);

  return (
    <main className="feed">
      <div className="container">
        <section className="left">
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={onFilterChange}
          />

          {isPending && <p>Loading matches…</p>}
          {error && <p>Something went wrong: {error.message}</p>}

          {data && filteredMatches.length === 0 && (
            <p>No results for “{searchQuery}”.</p>
          )}

          {data &&
            filteredMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
        </section>

        <aside className="right">
          <UpcomingMatches />
          <NearbyPubs />
        </aside>
      </div>
    </main>
  );
};

export default Feed;
