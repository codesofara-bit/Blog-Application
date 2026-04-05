import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'
import { signOut } from "firebase/auth"
import { auth } from "../firebase/firebase-config"
import { useLocation } from "react-router-dom"

const Navbar = () => {
  const navigate=useNavigate()
  const {user}=useContext(UserContext)
  const location = useLocation()
  return (
    <div className='navbar'>
        <h1>BLOGGER</h1>
        {user?(
        <div className='nav-buttons'>
            {location.pathname === "/blog" && (
              <button onClick={()=>navigate('/blog/add')}>
                Add Blog
              </button>
            )}
            <button onClick={async () => {await signOut(auth);navigate('/signin')}}>Sign Out</button>
        </div>)
        :
        (
          <div className='nav-buttons'>
            <button onClick={()=>navigate('/signin')}>Sign In</button>
          </div>
        )
        }
    </div>
  )
}

export default Navbar