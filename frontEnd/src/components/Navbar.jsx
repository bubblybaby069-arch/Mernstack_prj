import './Navbar.css';
import{Link} from 'react-router-dom';


const Navbar = () => {
  return (
    <div>
        <ul class="ul">
            <li><Link to={'/'}className='link'>Home</Link></li>
            <li><Link to={'/about'}className='link'>About</Link></li>
            <li><Link to={'/services'}className='link'>Service</Link></li>
            <li><Link to={'/contact'}className='link'>Contact</Link></li>
            <li><Link to={'/usestate'}className='link'>UseState</Link></li>
              <li><Link to={'/login'}className='link'>Login</Link></li>
                <li><Link to={'/register'}className='link'>Register</Link></li>

        </ul>
    </div>
  )
}

export default Navbar