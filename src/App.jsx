import "./App.css";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter  } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import ErrorPage from "./components/ErrorPage";

const AppLayout = () =>{
  return (
    <div className="app">
      {/* Header */}
      <Header/>
      <Body/>
    </div>
  )
}

export const appRouter =  createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    errorElement:<ErrorPage/>
  },{
    path:"/about",
    element:<About/>
  },{
    path:"/contact",
    element:<Contact/>

  }
])


export default AppLayout
