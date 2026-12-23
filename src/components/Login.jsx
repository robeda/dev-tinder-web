import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "./../utils/userSlice";
import { BASE_URL } from "./../utils/constants";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("iqra@gmail.com");
  const [password, setPassword] = useState("Iqra@123");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );

      dispatch(addUser(res.data.user));
      return navigate("/feed");
    } catch (err) {
      const message = err.response?.data?.message || "Something went wrong";
      setError(message);
    }
  };
  return (
    <>
      <div className="hero bg-base-200 ">
        <div className="hero-content flex-col ">
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  value={email}
                  className="input"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                />
                <label className="label"> Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="Password"
                />

                <div>
                  <a className=" text-red-500">{error}</a>
                </div>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4" onClick={handleLogin}>
                  Login
                </button>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Login;
