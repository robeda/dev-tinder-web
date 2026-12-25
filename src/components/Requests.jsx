import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequest } from "../utils/requestSlice";
import { BASE_URL } from "../utils/constants";

const Requests = () => {
  const requests = useSelector((store) => store.request);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    const fetchRequests = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await axios.get(`${BASE_URL}/user/requests/received`, {
          withCredentials: true,
        });
        if (active) dispatch(addRequest(response.data?.data || []));
      } catch (requestError) {
        if (active) {
          setError(
            requestError.response?.data?.message ||
              "We couldn’t load your requests. Please try again.",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };
    fetchRequests();
    return () => {
      active = false;
    };
  }, [dispatch, retryCount]);

  const reviewRequest = async (status, requestId) => {
    setError("");
    setPendingId(requestId);
    try {
      await axios.post(
        `${BASE_URL}/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(requestId));
    } catch (requestError) {
      const responseMessage =
        requestError.response?.data?.message || requestError.response?.data;
      setError(
        typeof responseMessage === "string"
          ? responseMessage
          : "Your response couldn’t be saved. Please try again.",
      );
    } finally {
      setPendingId("");
    }
  };

  return (
    <main className="page-container content-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">The first hello</span>
          <h1>Connection requests</h1>
          <p>People who would like to connect with you.</p>
        </div>
        {!isLoading && !error && (
          <span className="heading-chip">{requests?.length || 0} waiting</span>
        )}
      </div>
      {error && <div className="alert alert-error request-page-error" role="alert">{error}</div>}
      {isLoading ? (
        <div className="empty-state card-surface" aria-live="polite">
          <span className="loading loading-spinner loading-lg text-primary" />
          <p>Checking your requests…</p>
        </div>
      ) : error && !requests ? (
        <div className="empty-state card-surface">
          <button className="btn btn-primary" onClick={() => setRetryCount((count) => count + 1)}>
            Try again
          </button>
        </div>
      ) : requests?.length === 0 ? (
        <div className="empty-state card-surface">
          <span className="empty-icon" aria-hidden="true">✉</span>
          <h2>No requests just yet</h2>
          <p>When someone wants to connect, you’ll find their note here.</p>
        </div>
      ) : (
        <div className="people-grid">
          {requests?.map((request) => {
            const person = request.fromUserId;
            if (!person) return null;
            return (
              <article className="person-card card-surface request-card" key={request._id}>
                {person.photoUrl ? (
                  <img
                    src={person.photoUrl}
                    alt={`${person.firstName} ${person.lastName || ""}`}
                    className="person-avatar"
                  />
                ) : (
                  <div className="person-avatar avatar-placeholder">
                    {person.firstName?.[0] || "D"}
                  </div>
                )}
                <div className="person-info">
                  <h2>{person.firstName} {person.lastName}</h2>
                  {(person.age || person.gender) && (
                    <span>{[person.age, person.gender].filter(Boolean).join(" · ")}</span>
                  )}
                  <p>{person.about || "A DevTinder developer."}</p>
                  {person.skills?.length > 0 && (
                    <div className="skill-list">
                      {person.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  )}
                </div>
                <div className="request-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => reviewRequest("rejected", request._id)}
                    disabled={Boolean(pendingId)}
                  >
                    {pendingId === request._id ? "Saving…" : "Not now"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => reviewRequest("accepted", request._id)}
                    disabled={Boolean(pendingId)}
                  >
                    {pendingId === request._id ? "Saving…" : "Connect"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default Requests;
