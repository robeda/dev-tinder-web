import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const location = useLocation();
  const [email, setEmail] = useState(
    () => location.state?.registeredEmail || "",
  );
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const response = await axios.post(
        `${BASE_URL}/login`,
        { email, password },
        { withCredentials: true },
      );
      dispatch(addUser(response.data.user));
      navigate(location.state?.from || "/", { replace: true });
    } catch (loginError) {
      setError(
        loginError.response?.data?.message ||
          "We couldn’t sign you in. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-container login-layout">
      <section className="login-intro">
        <span className="eyebrow">A better way to meet your next teammate</span>
        <h1>
          Find your
          <br />
          <span className="gradient-text">people in tech.</span>
        </h1>
        <p>
          Meet thoughtful developers, share what you’re building, and turn a
          good connection into your next great collaboration.
        </p>
        <div className="login-proof">
          <span className="proof-avatars" aria-hidden="true">
            <span>R</span>
            <span>M</span>
            <span>A</span>
          </span>
          <span>Good things start with a hello.</span>
        </div>
      </section>

      <section className="login-card card-surface" aria-labelledby="login-title">
        <div className="login-card-heading">
          <span className="section-kicker">Welcome back</span>
          <h2 id="login-title">Sign in to DevTinder</h2>
          <p>Your next great connection is just around the corner.</p>
        </div>
        <form className="form-control" onSubmit={handleLogin}>
          {location.state?.signupSuccess && (
            <div className="alert alert-success login-error" role="status">
              Your account is ready. Sign in to get started.
            </div>
          )}
          <label className="field-label" htmlFor="login-email">
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            value={email}
            className="input input-bordered"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          <label className="field-label" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="input input-bordered"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
          {error && (
            <div className="alert alert-error login-error" role="alert">
              <span>{error}</span>
            </div>
          )}
          <button
            className="btn btn-primary login-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>
        <p className="login-footnote">
          New to the community?{" "}
          <Link to="/signup" className="text-link">Create an account</Link>
        </p>
      </section>
    </main>
  );
};

export default Login;
