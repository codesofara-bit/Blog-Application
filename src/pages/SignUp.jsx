import { createUserWithEmailAndPassword } from "firebase/auth"
import { useForm } from "react-hook-form"
import { auth, db } from "../firebase/firebase-config"
import { useNavigate } from "react-router-dom"
import { doc, setDoc } from "firebase/firestore"
import toast from "react-hot-toast"
import { useContext, useEffect } from "react"
import { UserContext } from "../context/UserContext"
import { Link } from "react-router-dom"

export default function SignUp(){
  const {register, handleSubmit,formState:{errors}}=useForm()
  const navigate=useNavigate()
  const { user } = useContext(UserContext)

  const onsubmit=async (data)=>{
    try{
      const userCredentials=await createUserWithEmailAndPassword(auth,data.email,data.password)
      await setDoc(doc(db,'users',userCredentials.user.uid),{
        uid:userCredentials.user.uid,
        name:data.name,
        email:data.email
      })
      toast.success("Account created successfully")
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
        <h2>Create Account</h2>
        <div className="form-group">
          <label>Name</label>
          <input type='text' placeholder="Enter your name..." {...register("name",{
            required:"Name is required"
          })}/>
          {errors.name && <p style={{color:"red"}}>{errors.name.message}</p>}
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email..." {...register("email",{
            required:"Email is required",
            pattern:{
              value:/^\S+@\S+\.\S+$/,
              message:'Invalid email'
            }
          })}/>
          {errors.email && <p style={{color:"red"}}>{errors.email.message}</p>}
        </div>
        <div className="form-group">
        <label>Password</label>
          <input type="password" placeholder="Enter your password..." {...register("password",{
            required:'Password is required',
            minLength:{
              value:6,
              message:'Password must be atleast 6 characters'
            }
          })}/>
          {errors.password && <p style={{color:"red"}}>{errors.password.message}</p>}
        </div>
        <button type="submit" className="signup-btn">Sign Up</button>
        <p style={{ marginTop: "1rem" }}>Already have an account? <Link to="/signin">Sign In</Link></p>
      </form>
    </div>
  )
}