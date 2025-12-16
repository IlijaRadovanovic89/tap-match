import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@context/AuthContext";

import "@styles/Auth.css";
import TMLogo from "@assets/TMLogo.jpg";

const Auth = () => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = username.trim();

    if (!trimmed) {
      setError("Username is required.");
      return;
    }

    setError("");

    login({
      id: Date.now(),
      username: trimmed,
      favoriteClub: "Liverpool",
      location: "Belgrade",
    });

    const from = location.state?.from || "/";
    navigate(from, { replace: true });
  };

  const handleUsernameChange = (value) => {
    setUsername(value);
    if (error) setError("");
  };

  return (
    <main className="authorisation">
      <div className="auth-container">
        <section className="auth-card">
          <div className="brandRow">
            <img className="brandLogo" src={TMLogo} alt="TapMatch logo" />
            <div>
              <h1 className="auth-title">Log in</h1>
              <p className="auth-subtitle">Find Your Crowd</p>
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span className="auth-label">Username</span>
              <input
                className="auth-input"
                value={username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                placeholder="IlijaLFC"
              />
            </label>

            <div className="auth-actions">
              <button className="auth-primaryBtn" type="submit">
                Log in
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Auth;
