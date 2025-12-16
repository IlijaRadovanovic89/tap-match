import "@styles/ProfileHeader.css";
import { useAuth } from "@context/AuthContext";

const ProfileHeader = () => {
  const { user } = useAuth();
  if (!user) return null;

  const initials = (user.username || "TM").slice(0, 2).toUpperCase();

  return (
    <section className="profile-card">
      <div className="topRow">
        <div className="avatar">{initials}</div>

        <div className="userInfo">
          <h2 className="username">@{user.username}</h2>
          <p className="meta">{user.location || "No location set"}</p>

          <div className="badges">
            <span className="badge">{user.favoriteClub || "—"}</span>
          </div>
        </div>
      </div>

      <div className="statusRow">
        <span className="statusLabel">Status</span>
        <span className="statusValue">
          {user.status || "Looking for a crowd"}
        </span>
      </div>
    </section>
  );
};

export default ProfileHeader;
