import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import { addFeed } from "../utils/feedSlice";
import { addConnection } from "../utils/connectionSlice";
import { addRequest } from "../utils/requestSlice";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await axios.post(`${BASE_URL}/logout`, {}, { withCredentials: true });
      dispatch(removeUser());
      dispatch(addFeed(null));
      dispatch(addConnection(null));
      dispatch(addRequest(null));
      navigate("/login", { replace: true });
    } catch (error) {
      setLogoutError(
        error.response?.data?.message || "Unable to sign out. Please retry.",
      );
    }
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link-active" : ""}`;

  return (
    <header className="site-header">
      <nav className="navbar site-navbar page-container" aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="DevTinder home">
          <span className="brand-mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          <span>dev<span className="brand-accent">tinder</span></span>
        </Link>
        {user ? (
          <>
            <div className="desktop-nav">
              <NavLink to="/" end className={navLinkClass}>Discover</NavLink>
              <NavLink to="/connections" className={navLinkClass}>Connections</NavLink>
              <NavLink to="/requests" className={navLinkClass}>Requests</NavLink>
            </div>
            <div className="dropdown dropdown-end account-menu">
              <button
                type="button"
                tabIndex={0}
                className="account-trigger"
                aria-label={`Account menu for ${user.firstName}`}
              >
                {user.photoUrl ? (
                  <img src={user.photoUrl} alt="" className="account-avatar" />
                ) : (
                  <span className="account-avatar account-initials">
                    {user.firstName?.[0] || "D"}
                  </span>
                )}
                <span className="account-name">Hi, {user.firstName}</span>
                <span className="account-chevron" aria-hidden="true">⌄</span>
              </button>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content account-dropdown"
              >
                <li><Link to="/profile">Edit profile</Link></li>
                <li><Link to="/connections">My connections</Link></li>
                <li><Link to="/requests">Connection requests</Link></li>
                <li><button type="button" onClick={handleLogout}>Sign out</button></li>
              </ul>
            </div>
          </>
        ) : (
          <div className="public-nav-actions">
            <Link to="/login" className="nav-link">Sign in</Link>
            <Link to="/signup" className="btn btn-primary nav-signin">Join free</Link>
          </div>
        )}
      </nav>
      {user && (
        <div className="mobile-nav" aria-label="Mobile navigation">
          <NavLink to="/" end className={navLinkClass}>Discover</NavLink>
          <NavLink to="/connections" className={navLinkClass}>Connections</NavLink>
          <NavLink to="/requests" className={navLinkClass}>Requests</NavLink>
          <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
        </div>
      )}
      {logoutError && (
        <div className="page-container nav-error" role="alert">{logoutError}</div>
      )}
    </header>
  );
};

export default NavBar;
