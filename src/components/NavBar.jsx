import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "@styles/NavBar.css";

import Search from "@assets/search.svg";
import TMLogo from "@assets/TMLogo.jpg";
import MenuHamburger from "@assets/menu-hamburger.svg";

import { useAuth } from "@context/AuthContext";

const NavBar = ({ searchQuery, onSearchChange, onReset }) => {
  const { user, isAuthed, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAuthClick = () => {
    if (!isAuthed) {
      navigate("/auth", { state: { from: location.pathname } });
      setIsMenuOpen(false);
      return;
    }

    logout();
    onReset?.();
    setIsMenuOpen(false);
    navigate("/");
  };

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav>
      <div className="nav-container">
        <div className="navbar-logo">
          <Link to="/">
            <img src={TMLogo} alt="TapMatch Logo" />
            TapMatch
          </Link>
        </div>

        <div className="search-input">
          <img src={Search} alt="Search icon" />
          <input
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="auth auth-desktop">
          {isAuthed && (
            <Link to="/profile" className="userLink">
              @{user.username}
            </Link>
          )}
          <button className="loginBtn" type="button" onClick={handleAuthClick}>
            {isAuthed ? "Log out" : "Log in"}
          </button>
        </div>

        <div className="auth auth-mobile">
          <button
            className="hamburgerBtn"
            type="button"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            onClick={handleToggleMenu}
          >
            <img src={MenuHamburger}></img>
          </button>
        </div>

        {isMenuOpen && (
          <div className="menuBackdrop" onClick={handleCloseMenu} />
        )}

        <div className={`menuPanel ${isMenuOpen ? "is-open" : ""}`}>
          <div className="menuHeader">
            <span className="menuTitle">Menu</span>
            <button
              className="menuCloseBtn"
              type="button"
              onClick={handleCloseMenu}
            >
              ✕
            </button>
          </div>

          <div className="menuSection">
            <div className="menuSearch">
              <img src={Search} alt="Search icon" />
              <input
                type="search"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          <div className="menuSection">
            {isAuthed && (
              <Link
                to="/profile"
                className="menuLink"
                onClick={handleCloseMenu}
              >
                Go to profile (@{user.username})
              </Link>
            )}

            <button
              className="menuActionBtn"
              type="button"
              onClick={handleAuthClick}
            >
              {isAuthed ? "Log out" : "Log in"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
