import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import light from '../icons/dark.svg';
import dark from '../icons/light.svg';
function Nav(){

const{theme,setTheme} = useContext(ThemeContext);
console.log(theme);
  let myStyle = {};
  if(theme === 'dark'){
    myStyle = {
      backgroundColor : 'blue'
    }
  } 
  else if(theme === 'light'){
    myStyle = {
      backgroundColor : 'red'
    }
  }

  
 
    return(
        <>
           <header>
          <nav className="navbar navbar-expand-sm" style={myStyle}
          // onClick={()=>setTheme('dark')}
           >

  <div className="container-fluid">
   
    <ul className="navbar-nav">
      <li className="nav-item">
        <NavLink className="nav-link" to="/home">Home</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/about">About</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/contact">Contact</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/reg">Register</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/contact">Contact</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/login">Login</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/product">Product</NavLink>
      </li>
      {
       theme === 'dark'?
       (
        <img src={light} alt="light"
          onClick={()=>setTheme('light')}
        />
       ):
       (
          <img src={dark} alt="dark"
          onClick={()=>setTheme('dark')}
        />
       )

      }

    </ul>
  </div>

</nav>
           </header>
           <main>
            <Outlet/>
           </main>
        </>
    )
}
export default Nav;