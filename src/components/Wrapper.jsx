import { Box } from "@mui/material";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar"
import { Outlet, useNavigate,  } from "react-router-dom";
import { useEffect } from "react";

const Wrapper = () => {

  //   const navigate = useNavigate()
  // const loginData = JSON.parse(localStorage.getItem("loginData"))
  // useEffect(()=>{
  //     if(!loginData){
  //       navigate("/login")
  //     }
  // },[loginData])

  return (
    <>
     <Box sx={{ display: "flex", height: "130vh" }}>
      



      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />
    
      </Box>

            {/* <Box sx={{ width: "300px", bgcolor: "#f4f4f4",mt:20 }}>
        <Sidebar />
      </Box> */}




      
    </Box>
    </>
  )
}

export default Wrapper;