import { useState } from "react"
import {LOGO_URL} from "../../utills/constants"
const Header = () =>{
  const [btnName, setBtnName] = useState('Login')
  return(
    <div className="Header">
      <div className="logo-container">
        <img className="logo"  src={LOGO_URL} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
          <button className="login-btn" onClick= {()=>setBtnName(btnName === "Login" ? "Logout" : "Login")}>{btnName}</button>
        </ul>
      </div>
    </div>
  )
}

export default Header