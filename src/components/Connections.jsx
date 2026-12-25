import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";
import { BASE_URL } from "../utils/constants";

const Connections = () => {
  const connections = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    const fetchConnections = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await axios.get(`${BASE_URL}/user/connections`, {
          withCredentials: true,
        });
        if (active) dispatch(addConnection(response.data?.data || []));
      } catch (requestError) {
        if (active) {
          setError(
            requestError.response?.data?.message ||
              "We couldn’t load your connections. Please try again.",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };
    fetchConnections();
    return () => {
      active = false;
    };
  }, [dispatch, retryCount]);

  return (
    <main className="page-container content-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Your growing network</span>
          <h1>Connections</h1>
          <p>People you’ve connected with on DevTinder.</p>
        </div>
        {!isLoading && !error && (
          <span className="heading-chip">{connections?.length || 0} connections</span>
        )}
      </div>
      {isLoading ? (
        <div className="empty-state card-surface" aria-live="polite">
          <span className="loading loading-spinner loading-lg text-primary" />
          <p>Loading your connections…</p>
        </div>
      ) : error ? (
        <div className="empty-state card-surface">
          <h2>We hit a small snag</h2>
          <p role="alert">{error}</p>
          <button className="btn btn-primary" onClick={() => setRetryCount((count) => count + 1)}>
            Try again
          </button>
        </div>
      ) : connections?.length === 0 ? (
        <div className="empty-state card-surface">
          <span className="empty-icon" aria-hidden="true">♡</span>
          <h2>Your network starts with a hello</h2>
          <p>Explore developers and send a connection request to meet your people.</p>
        </div>
      ) : (
        <div className="people-grid">
          {connections?.map((connection) => (
            <article className="person-card card-surface" key={connection._id}>
              {connection.photoUrl ? (
                <img
                  src={connection.photoUrl}
                  alt={`${connection.firstName} ${connection.lastName || ""}`}
                  className="person-avatar"
                />
              ) : (
                <div className="person-avatar avatar-placeholder">
                  {connection.firstName?.[0] || "D"}
                </div>
              )}
              <div className="person-info">
                <h2>{connection.firstName} {connection.lastName}</h2>
                {(connection.age || connection.gender) && (
                  <span>{[connection.age, connection.gender].filter(Boolean).join(" · ")}</span>
                )}
                <p>{connection.about || "A DevTinder connection."}</p>
                {connection.skills?.length > 0 && (
                  <div className="skill-list">
                    {connection.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                )}
              </div>
              <span className="connected-badge">Connected</span>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default Connections;
