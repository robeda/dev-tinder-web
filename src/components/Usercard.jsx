import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { removeFeed } from "../utils/feedSlice";

const Usercard = ({ user, interactive = true }) => {
  const dispatch = useDispatch();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const { _id, firstName, lastName, photoUrl, age, gender, about, skills = [] } = user;

  const handleSendRequest = async (status) => {
    setError("");
    setPending(true);
    try {
      await axios.post(
        `${BASE_URL}/request/send/${status}/${_id}`,
        {},
        { withCredentials: true },
      );
      dispatch(removeFeed(_id));
    } catch (requestError) {
      const responseMessage =
        requestError.response?.data?.message || requestError.response?.data;
      setError(
        typeof responseMessage === "string"
          ? responseMessage
          : "Your request couldn’t be sent. Please try again.",
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <article className={`developer-card card-surface${interactive ? "" : " developer-card-preview"}`}>
      <div className="developer-photo">
        {photoUrl ? (
          <img src={photoUrl} alt={`${firstName} ${lastName || ""}`} />
        ) : (
          <div className="photo-placeholder" aria-label="No profile photo">
            <span>{firstName?.[0] || "D"}</span>
          </div>
        )}
        <span className="photo-caption">DEV · COMMUNITY</span>
      </div>
      <div className="developer-details">
        <div className="developer-title">
          <div>
            <h2>{firstName} {lastName}</h2>
            {(age || gender) && (
              <p className="developer-meta">
                {[age, gender].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>
          <span className="online-indicator"><span /> Open to connect</span>
        </div>
        <p className="developer-about">{about || "A new member of the DevTinder community."}</p>
        {skills.length > 0 && (
          <div className="skill-list" aria-label="Skills">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        )}
        {interactive && (
          <>
            {error && <div className="alert alert-error request-error" role="alert">{error}</div>}
            <div className="developer-actions">
              <button
                type="button"
                className="btn btn-outline pass-button"
                onClick={() => handleSendRequest("ignored")}
                disabled={pending}
              >
                Pass
              </button>
              <button
                type="button"
                className="btn btn-primary connect-button"
                onClick={() => handleSendRequest("interested")}
                disabled={pending}
              >
                {pending ? (
                  <><span className="loading loading-spinner loading-sm" /> Sending…</>
                ) : (
                  <>Say hello <span aria-hidden="true">↗</span></>
                )}
              </button>
            </div>
            <p className="card-footnote">A connection request is just the start.</p>
          </>
        )}
      </div>
    </article>
  );
};

export default Usercard;
