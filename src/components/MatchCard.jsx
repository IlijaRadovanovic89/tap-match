import "@styles/MatchCard.css";

const MatchCard = ({ match }) => {
  const pubText =
    typeof match.pub === "string"
      ? match.pub
      : `${match.pub?.name ?? ""}, ${match.pub?.area ?? ""}`;

  const distance =
    typeof match.pub === "object" && match.pub?.distanceKm != null
      ? ` • ${match.pub.distanceKm} km`
      : "";

  const going =
    typeof match.crowd === "number" ? match.crowd : match.crowd?.going ?? 0;

  return (
    <article className="match-card">
      <h3 className="title">
        {match.homeTeam} <span>vs</span> {match.awayTeam}
      </h3>

      <div className="info">
        <span>
          📍 {pubText}
          {distance}
        </span>
        <span>🕒 {match.time}</span>
      </div>

      <div className="crowd">👥 {going} people going</div>

      <p className="message">
        “{match.message}” – <strong>{match.host}</strong>
      </p>

      <div className="actions">
        <button className="join" type="button">
          Join Crowd
        </button>
        <button className="pub" type="button">
          View Pub
        </button>
      </div>
    </article>
  );
};

export default MatchCard;
