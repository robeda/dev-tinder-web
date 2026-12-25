import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { addUser, removeUser } from "../utils/userSlice";
import { addFeed } from "../utils/feedSlice";
import { addConnection } from "../utils/connectionSlice";
import { addRequest } from "../utils/requestSlice";
import { BASE_URL } from "../utils/constants";
import Footer from "./Footer";
import NavBar from "./NavBar";

const Body = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const location = useLocation();
  const [initialized, setInitialized] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/profile/view`, {
          withCredentials: true,
        });
        if (active) dispatch(addUser(response.data));
      } catch (error) {
        if (!active) return;
        if (error.response?.status === 401) {
          dispatch(removeUser());
          dispatch(addFeed(null));
          dispatch(addConnection(null));
          dispatch(addRequest(null));
        } else {
          setAuthError(
            error.response?.data?.message || "Unable to connect to DevTinder.",
          );
        }
      } finally {
        if (active) setInitialized(true);
      }
    };

    fetchProfile();
    return () => {
      active = false;
    };
  }, [dispatch]);

  const isPublicPage =
    location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className="app-shell">
      <NavBar />
      {authError && !user && !isPublicPage ? (
        <main className="page-container">
          <div className="alert alert-error" role="alert">
            <span>{authError}</span>
          </div>
        </main>
      ) : !initialized && !isPublicPage ? (
        <main className="page-container flex min-h-[60vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" aria-label="Loading your profile" />
        </main>
      ) : !user && !isPublicPage ? (
        <Navigate to="/login" replace state={{ from: location.pathname }} />
      ) : (
        <Outlet />
      )}
      <Footer />
    </div>
  );
};

export default Body;
