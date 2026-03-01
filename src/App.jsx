import React from "react"
import logo from './assets/logo.png'
import './App.css'
function App(){
  return(
    <div className="Head">
      <div className="logo-img">
        <img src={logo} alt="" />

      </div>
      <div className="nav-bar">
        <ul>
          <li>Menu</li>
          <li>Location</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

      </div>
      <div className="Click">
      <button className="btn">Login</button>
      </div>

    </div>
  
    
  )
}
export default App;
