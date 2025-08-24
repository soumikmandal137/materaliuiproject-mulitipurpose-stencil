import { createBrowserRouter } from "react-router-dom"
import Wrapper from "../components/Wrapper"
import  Login  from "../page/Login"
import SignUp from "../page/Signup"

import Navbar from"../components/Navbar"


const Route = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
 {
    path: "/admin",
    element: <Wrapper/>,
    children: [
      {
        path: "list",
        element: <Navbar/>,
      },
      // {
      //   path: "add",
      //   element: <Studentadd />,
      // },
      // {
      //   path: "edit/:id",
      //   element: <Studentadd/>,
      // },
      // {
      //   path: "settings",
      //   element:<Settings/>
      // },
    ],
  },


])
export default Route;