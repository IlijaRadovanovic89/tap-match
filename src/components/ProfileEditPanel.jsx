import "@styles/ProfileEditPanel.css";

import { useEffect, useState } from "react";
import { useAuth } from "@context/AuthContext";

const ProfileEditPanel = () => {
  const { user, updateUser } = useAuth();

  const [form, setForm] = useState({
    username: "",
    location: "",
    favoriteClub: "",
    status: "",
  });

  useEffect(() => {
    if (!user) return;
    setForm({
      username: user.username || "",
      location: user.location || "",
      favoriteClub: user.favoriteClub || "",
      status: user.status || "Looking for a crowd",
    });
  }, [user]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    if (!form.username.trim()) return;

    updateUser({
      username: form.username.trim(),
      location: form.location.trim(),
      favoriteClub: form.favoriteClub.trim(),
      status: form.status,
    });
  };

  if (!user) return null;

  return (
    <section className="card">
      <h3 className="title">Edit profile</h3>

      <div className="form">
        <div className="field">
          <span className="label">Username</span>
          <input
            className="input"
            value={form.username}
            onChange={(e) => handleChange("username", e.target.value)}
            placeholder="Enter username"
          />
        </div>

        <div className="field">
          <span className="label">Location</span>
          <input
            className="input"
            value={form.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="City / country"
          />
        </div>

        <div className="field">
          <span className="label">Favorite club</span>
          <input
            className="input"
            value={form.favoriteClub}
            onChange={(e) => handleChange("favoriteClub", e.target.value)}
            placeholder="e.g. Liverpool"
          />
        </div>

        <div className="field">
          <span className="label">Status</span>
          <select
            className="select"
            value={form.status}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            <option>Looking for a crowd</option>
            <option>Have a regular crew</option>
            <option>Prefer quiet</option>
          </select>
        </div>

        <button className="saveBtn" type="button" onClick={handleSave}>
          Save
        </button>

        <p className="note">Tip: keep it short and clear.</p>
      </div>
    </section>
  );
};

export default ProfileEditPanel;
