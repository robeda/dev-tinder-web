import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (event) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Your passwords don’t match.");
      return;
    }
    if (
      password.length < 8 ||
      !/[a-z]/.test(password) ||
      !/[A-Z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[^A-Za-z0-9]/.test(password)
    ) {
      setError(
        "Use at least 8 characters, including uppercase and lowercase letters, a number, and a symbol.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(
        `${BASE_URL}/signup`,
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          password,
        },
        { withCredentials: true },
      );
      navigate("/login", {
        replace: true,
        state: { registeredEmail: email.trim().toLowerCase(), signupSuccess: true },
      });
    } catch (signupError) {
      setError(
        signupError.response?.data?.message ||
          "We couldn’t create your account. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-container login-layout signup-layout">
      <section className="login-intro">
        <span className="eyebrow">Build your circle</span>
        <h1>
          Good things
          <br />
          <span className="gradient-text">happen together.</span>
        </h1>
        <p>
          Create your profile, meet developers who get your work, and make room
          for your next collaboration.
        </p>
        <div className="signup-note">
          <span aria-hidden="true">✦</span>
          <span>Real people. Shared interests. Better connections.</span>
        </div>
      </section>

      <section className="login-card card-surface signup-card" aria-labelledby="signup-title">
        <div className="login-card-heading">
          <span className="section-kicker">Your next chapter starts here</span>
          <h2 id="signup-title">Create your account</h2>
          <p>Join the community and start meeting your people.</p>
        </div>
        <form className="form-control signup-form" onSubmit={handleSignup}>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="signup-first-name">First name</label>
              <input
                id="signup-first-name"
                className="input input-bordered"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                autoComplete="given-name"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="signup-last-name">Last name</label>
              <input
                id="signup-last-name"
                className="input input-bordered"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                autoComplete="family-name"
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              className="input input-bordered"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              className="input input-bordered"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              minLength="8"
              required
            />
            <span className="password-hint">
              8+ characters with uppercase, lowercase, number, and symbol.
            </span>
          </div>
          <div className="form-field">
            <label htmlFor="signup-confirm-password">Confirm password</label>
            <input
              id="signup-confirm-password"
              type="password"
              className="input input-bordered"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              required
            />
          </div>
          {error && <div className="alert alert-error login-error" role="alert">{error}</div>}
          <button className="btn btn-primary login-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <><span className="loading loading-spinner loading-sm" /> Creating account…</>
            ) : (
              "Create account"
            )}
          </button>
        </form>
        <p className="login-footnote">
          Already part of the community?{" "}
          <Link to="/login" className="text-link">Sign in</Link>
        </p>
      </section>
    </main>
  );
};

export default Signup;
