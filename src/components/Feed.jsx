import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";
import Usercard from "./Usercard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (feed !== null) return undefined;
    let active = true;

    const getFeedData = async () => {
      setError("");
      try {
        const response = await axios.get(`${BASE_URL}/user/feed`, {
          withCredentials: true,
        });
        if (active) dispatch(addFeed(response.data?.data || []));
      } catch (requestError) {
        if (active) {
          setError(
            requestError.response?.data?.message ||
              "We couldn’t load new developers. Please try again.",
          );
        }
      }
    };

    getFeedData();
    return () => {
      active = false;
    };
  }, [dispatch, feed, retryCount]);

  return (
    <main className="page-container content-page discover-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Your community starts here</span>
          <h1>Discover developers</h1>
          <p>Meet people who are building what you care about.</p>
        </div>
        <span className="heading-chip">Made for meaningful connections</span>
      </div>
      {error ? (
        <div className="empty-state card-surface">
          <span className="empty-icon" aria-hidden="true">↻</span>
          <h2>We hit a small snag</h2>
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              dispatch(addFeed(null));
              setRetryCount((count) => count + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : feed === null ? (
        <div className="empty-state card-surface" aria-live="polite">
          <span className="loading loading-spinner loading-lg text-primary" />
          <p>Finding your next great connection…</p>
        </div>
      ) : feed.length === 0 ? (
        <div className="empty-state card-surface">
          <span className="empty-icon" aria-hidden="true">✦</span>
          <h2>You’re all caught up</h2>
          <p>There are no new developers to discover right now. Check back soon.</p>
        </div>
      ) : (
        <Usercard user={feed[0]} />
      )}
    </main>
  );
};

export default Feed;
