import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import UserCard from "./Usercard";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [about, setAbout] = useState(user.about || "");
  const [gender, setGender] = useState(user.gender || "");
  const [age, setAge] = useState(user.age == null ? "" : String(user.age));
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl || "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const dispatch = useDispatch();

  const saveProfile = async (event) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const parsedAge = age === "" ? undefined : Number(age);
    if (!trimmedFirstName || !trimmedLastName) {
      setError("First and last name are required.");
      return;
    }
    if (
      parsedAge !== undefined &&
      (!Number.isInteger(parsedAge) || parsedAge < 18 || parsedAge > 120)
    ) {
      setError("Age must be a whole number between 18 and 120.");
      return;
    }

    setIsSaving(true);
    try {
      const response = await axios.patch(
        `${BASE_URL}/profile/edit`,
        {
          firstName: trimmedFirstName,
          lastName: trimmedLastName,
          age: parsedAge,
          gender: gender.trim(),
          about: about.trim(),
          photoUrl: photoUrl.trim(),
        },
        { withCredentials: true },
      );
      dispatch(addUser(response.data.data));
      setFirstName(trimmedFirstName);
      setLastName(trimmedLastName);
      setSaved(true);
    } catch (saveError) {
      setError(
        saveError.response?.data?.message ||
          "Your profile couldn’t be saved. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="page-container content-page profile-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Make a great first impression</span>
          <h1>Your profile</h1>
          <p>Share a little about yourself and what you’re building.</p>
        </div>
      </div>
      <div className="profile-layout">
        <section className="profile-form card-surface">
          <div className="profile-form-heading">
            <span className="section-kicker">Your details</span>
            <h2>Edit your profile</h2>
          </div>
          <form onSubmit={saveProfile}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="first-name">First name</label>
                <input
                  id="first-name"
                  className="input input-bordered"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  autoComplete="given-name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="last-name">Last name</label>
                <input
                  id="last-name"
                  className="input input-bordered"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  type="number"
                  min="18"
                  max="120"
                  step="1"
                  className="input input-bordered"
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                  placeholder="Optional"
                />
              </div>
              <div className="form-field">
                <label htmlFor="gender">Gender</label>
                <input
                  id="gender"
                  className="input input-bordered"
                  value={gender}
                  onChange={(event) => setGender(event.target.value)}
                  placeholder="Optional"
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="photo-url">Profile photo URL</label>
              <input
                id="photo-url"
                type="url"
                className="input input-bordered"
                value={photoUrl}
                onChange={(event) => setPhotoUrl(event.target.value)}
                placeholder="https://example.com/your-photo.jpg"
              />
            </div>
            <div className="form-field">
              <label htmlFor="about">A little about you</label>
              <textarea
                id="about"
                className="textarea textarea-bordered"
                rows="4"
                maxLength="500"
                value={about}
                onChange={(event) => setAbout(event.target.value)}
                placeholder="What are you building or excited about?"
              />
              <span className="character-count">{about.length}/500</span>
            </div>
            {error && <div className="alert alert-error form-message" role="alert">{error}</div>}
            {saved && (
              <div className="alert alert-success form-message" role="status">
                Your profile has been updated.
              </div>
            )}
            <button className="btn btn-primary save-profile" type="submit" disabled={isSaving}>
              {isSaving ? (
                <><span className="loading loading-spinner loading-sm" /> Saving…</>
              ) : (
                "Save changes"
              )}
            </button>
          </form>
        </section>
        <aside className="profile-preview">
          <div className="preview-heading">
            <span className="section-kicker">The way others see you</span>
            <h2>Profile preview</h2>
          </div>
          <UserCard
            interactive={false}
            user={{
              firstName,
              lastName,
              photoUrl,
              age: age === "" ? undefined : Number(age),
              gender,
              about,
              skills: user.skills || [],
            }}
          />
        </aside>
      </div>
    </main>
  );
};

export default EditProfile;
