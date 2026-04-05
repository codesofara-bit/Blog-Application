import { signInWithEmailAndPassword } from "firebase/auth"
import { useForm } from "react-hook-form"
import { auth } from "../firebase/firebase-config"
import { useNavigate } from "react-router-dom"
import { useContext, useEffect } from "react"
import { UserContext } from "../context/UserContext"
import { Link } from "react-router-dom"

export default function SignIn(){
  const {register,handleSubmit,formState:{errors}}=useForm()
  const navigate=useNavigate()
  const { user } = useContext(UserContext)

  const onsubmit= async (data)=>{
    try{
      const signedInUser=await signInWithEmailAndPassword(auth,data.email,data.password)
      navigate('/blog')
    }catch(err){
      console.log(err.message)
    }
  }
  useEffect(() => {
    if (user) navigate('/blog')
  }, [user])
  return(
    <div className="auth-page">
      <form onSubmit={handleSubmit(onsubmit)} className="auth-form">
        <h2>Sign In</h2>
        <div className="form-group">
          <label>Email</label>
          <input type='email' placeholder="Enter your email..." {...register("email",{required:"Email is required"})}/>
          {errors.email && <p style={{color:"red"}}>{errors.email.message}</p>}
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="Enter your password..." {...register("password",{required:"Password is required"})}/>
          {errors.password && <p style={{color:"red"}}>{errors.password.message}</p>}
        </div>
        <button type="submit" className="signin-btn">Sign In</button>
        <p style={{ marginTop: "1rem" }}>Don’t have an account? <Link to="/signup">Sign Up</Link></p>
      </form>
    </div>
  )
}