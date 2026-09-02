import "./App.css";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, Outlet  } from "react-router-dom";
import Contact from "./components/Contact";
import ErrorPage from "./components/ErrorPage";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import { lazy, Suspense } from "react";
import Shimmer from "./components/Shimmer";
import RestaurantMenu from "./components/RestaurantMenu";
import {Provider} from "react-redux"
import appStore from "../utills/appStore";


const Grocery = lazy(() => import("./components/Grocery"));
const About = lazy(()=>import("./components/About"))
const AppLayout = () =>{
  return (
    <Provider store={appStore}>
      <div className="app">
        {/* Header */}
        <Header/>
        <Outlet />
        <Footer/>
      </div>
    </Provider>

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
      element:<Suspense fallback={<Shimmer/>}><About/></Suspense>
    },{
    path:"/contact",
    element:<Contact/>
  },{
    path:"/cart",
    element:<Cart/>
  },{
    path:"/restaurants/:resId",
    element:<RestaurantMenu/>

  },{
    path:"/grocery",
    element:<Suspense fallback={<Shimmer/>}><Grocery/></Suspense>

  }],
    errorElement:<ErrorPage/>
  },
])


export default AppLayout
