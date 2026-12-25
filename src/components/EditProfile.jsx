import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../utils/constants";
import UserCard from "./Usercard";
import { useNavigate } from "react-router-dom";
const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setlastName] = useState(user.lastName);
  const [about, setAbout] = useState(user.about);
  const [gender, setGender] = useState(user.gender);
  const [age, setAge] = useState(user.age);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const saveProfile = async () => {
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          age,
          gender,
          about,
          photoUrl,
        },
        { withCredentials: true },
      );
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        navigate("/feed");
      }, 3000);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <div className="hero bg-base-200 flex justify-center my-10 ">
        <div className="card bg-base-100 w-96 shadow-sm flex-col ">
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  className="input"
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First Name"
                />
                <label className="label">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  className="input"
                  onChange={(e) => setlastName(e.target.value)}
                  placeholder="Last Name"
                />
                <label className="label">About</label>
                <textarea  placeholder="Primary" value={about}  onChange={(e) => setAbout(e.target.value)} className="textarea textarea-md"></textarea>
                {/* <input
                  type="text"
                  value={about}
                  className="input"
                  onChange={(e) => setAbout(e.target.value)}
                  placeholder="About"
                /> */}
                <label className="label">Gender</label>
                <input
                  type="text"
                  value={gender}
                  className="input"
                  onChange={(e) => setGender(e.target.value)}
                  placeholder="Gender"
                />
                <label className="label">Age</label>
                <input
                  type="number"
                  value={age}
                  className="input"
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Age"
                />
                <label className="label">Photo Url</label>
                <input
                  type="text"
                  value={photoUrl}
                  className="input"
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="Photo Url"
                />
                <div></div>
                <button className="btn btn-neutral mt-4" onClick={saveProfile}>
                  Save Profile
                </button>
              </fieldset>
            </div>
          </div>
        </div>
        <UserCard
          user={{ firstName, lastName, photoUrl, age, gender, about }}
        />
      </div>
      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};
export default EditProfile;
