import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import Usercard from "./Usercard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  const getfeedData = async () => {
     if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      console.log(res?.data)
      dispatch(addFeed(res?.data?.data));
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getfeedData();
  }, []);
if (!feed) return;
 if (feed.length <= 0)
    return <h1 className="flex justify-center my-10">No new users founds!</h1>;
  return feed &&(
    <>
      <Usercard user={feed[0]}/>
    </>
  );
};
export default Feed;
