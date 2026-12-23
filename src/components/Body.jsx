import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const Body = () => {
    const fetchProfile = async () => {
    try{
 const result = await axios.get(BASE_URL + "/profile/view",{withCredentials:true})
 console.log(result)
 useSelector(addUser(result.data))
    }
    catch(err){
        console.log(err)
    }
}
useEffect(()=>{
    fetchProfile();
})
    return (<>
    <NavBar></NavBar>
    <Outlet></Outlet>
    <Footer></Footer>
    </>
    )
}
export default Body