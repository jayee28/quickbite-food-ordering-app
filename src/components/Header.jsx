import { useState } from "react"
import {LOGO_URL} from "../../utills/constants"
import { Link } from "react-router-dom"
import useOnlineStatus from "../../utills/useOnlineStatus"
import { useSelector } from "react-redux"
Link
const Header = () =>{
  const [btnName, setBtnName] = useState('Login')
  const isOnline = useOnlineStatus()

  const cartItems = useSelector((store) => store.cart.addedItems)
  return(
    <div className="Header">
      <div className="logo-container">
        <img className="logo"  src={LOGO_URL} />
      </div>
      <div className="nav-items">
        <ul>
          <li>
            Online Status: {isOnline ? "🟢" : "🔴"}
          </li>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/about'>About Us</Link></li>
          <li><Link to='/contact'>Contact Us</Link></li>
          <li><Link to='/grocery'>Grocery</Link></li>
          <li><Link to='/cart'>Cart ({cartItems.length} items)</Link></li>
          <button className="login-btn" onClick= {()=>setBtnName(btnName === "Login" ? "Logout" : "Login")}>{btnName}</button>
        </ul>
      </div>
    </div>
  )
}

export default Header