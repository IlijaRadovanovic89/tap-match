import "@styles/Sidebar.css";

const UpcomingMatches = () => {
  return (
    <section className="panel">
      <h4 className="sidebar-title">Upcoming matches</h4>
      <ul className="list">
        <li className="item">
          <span>Brentford vs Man Utd</span>
          <span className="time">Today 21:00</span>
        </li>
        <li className="item">
          <span>Arsenal vs Man City</span>
          <span className="time">Tomorrow 18:30</span>
        </li>
        <li className="item">
          <span>Sunderland vs West Ham</span>
          <span className="time">Sun 16:00</span>
        </li>
      </ul>
    </section>
  );
};

export default UpcomingMatches;
