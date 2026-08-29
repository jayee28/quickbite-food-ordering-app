import "./App.css";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, Outlet  } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import ErrorPage from "./components/ErrorPage";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import RestaurentMenu from "./components/RestaurentMenu";

const AppLayout = () =>{
  return (
    <div className="app">
      {/* Header */}
      <Header/>
      <Outlet />
      <Footer/>
    </div>
  )
}

export const appRouter =  createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    children:[{
      path:"/",
      element:<Body/>
    },{
      path:"/about",
      element:<About/>
    },{
    path:"/contact",
    element:<Contact/>
  },{
    path:"/cart",
    element:<Cart/>
  },{
    path:"/restaurants/:resId",
    element:<RestaurentMenu/>

  }],
    errorElement:<ErrorPage/>
  },
])


export default AppLayout
