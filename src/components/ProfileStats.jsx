import "@styles/ProfileStats.css";
import { useAuth } from "@context/AuthContext";

const ProfileStats = () => {
  const { user } = useAuth();

  const stats = user?.stats || { events: 0, crowds: 0, pubs: 0 };

  return (
    <section className="grid">
      <div className="statCard">
        <p className="label">Events attended</p>
        <p className="value">{stats.events}</p>
        <p className="hint">Total</p>
      </div>

      <div className="statCard">
        <p className="label">Crowds joined</p>
        <p className="value">{stats.crowds}</p>
        <p className="hint">Total</p>
      </div>

      <div className="statCard">
        <p className="label">Pubs saved</p>
        <p className="value">{stats.pubs}</p>
        <p className="hint">Total</p>
      </div>
    </section>
  );
};

export default ProfileStats;
