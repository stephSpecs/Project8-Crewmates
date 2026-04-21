import { Link } from 'react-router-dom'
import icon from '../assets/among-us.svg'
import logo from '../assets/logo.png'
import '../App.css'

function NavBar() {
    
    return (
        <nav>
            <img src={icon} alt='among us icon' className='icon-img'/>
            <Link to='/'>Home</Link>
            <Link to='/gallery'>Gallery</Link>
            <Link to='/create'>Create Crewmate</Link>
            <img src={logo} alt='crewmates logo' className="logo-img" />
        </nav>
    )
}

export default NavBar