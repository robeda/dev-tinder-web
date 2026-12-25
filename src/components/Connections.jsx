import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";
import { useEffect } from "react";

const Connections = () => {
  const connections = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log(res.data?.data);
      dispatch(addConnection(res?.data?.data));
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchConnections();
  }, []);
  if (!connections) return;

  if (connections.length === 0) return <h1> No Connections Found</h1>;
  return (
    <>
      <div>
        {connections.map((connection) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            connection;
          return (
            <div className="card card-side bg-base-100 shadow-sm w-1/2 mx-auto" key={_id}>
             
                <figure className="p-10">
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes"
                    className="size-24 rounded-full object-cover"
                  />
                </figure>
                 <div className="card-body">
                <h2 className="card-title">
                  {firstName} {lastName}
                </h2>
                <p>{about}</p>
                <div className="justify-end card-actions"></div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default Connections;
