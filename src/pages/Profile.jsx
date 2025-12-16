import { useNavigate } from "react-router-dom";
import { useAuth } from "@context/AuthContext";

// components
import ProfileHeader from "@components/ProfileHeader";
import ProfileStats from "@components/ProfileStats";
import ProfileEditPanel from "@components/ProfileEditPanel";

//styles
import "@styles/Profile.css";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <main className="profile">
      <div className="profile-container">
        <div className="profile-grid">
          <div className="profile-main">
            <ProfileHeader />
            <ProfileStats />
          </div>

          <div className="profile-sidebar">
            <ProfileEditPanel />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
