import { Link } from "react-router-dom";
import '../style/Navbar.css'
function Navbr(){
  return(
    <nav className="navbar">
    <div className="logo">To-Do-List</div>
    <ul className="nav-link">
      <li> <Link to="/">List</Link></li>
      <li><Link to="/add">Add-Task</Link></li>
    </ul>
    </nav>
  )
}
export default Navbr;