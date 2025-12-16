import "@styles/Sidebar.css";

const NearbyPubs = () => {
  return (
    <section className="panel">
      <h4 className="sidebar-title">Pubs near you</h4>
      <div className="map-placeholder">Map preview</div>
      <p className="hint">
        Showing popular pubs where matches are being watched.
      </p>
    </section>
  );
};

export default NearbyPubs;
