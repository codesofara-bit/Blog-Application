import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { useContext } from "react"
import { UserContext } from "../context/UserContext"
import { db } from "../firebase/firebase-config"
import { useNavigate, useParams } from "react-router-dom"
import BlogForm from "../components/BlogForm"
import toast from "react-hot-toast"

export default function AddBlog(){
  const {user}=useContext(UserContext)
  const navigate=useNavigate()


  const onSubmit=async (data)=>{
      await addDoc(collection(db,'blogs'),{
        title:data.title,
        content:data.content,
        userId:user.uid,
        author:user.name,
        createdAt:serverTimestamp()
      })
      toast.success("Blog added successfully")
      navigate('/blog')
  }

  return(
    <BlogForm onSubmit={onSubmit} btnText="Add Blog"/>
  )
} 