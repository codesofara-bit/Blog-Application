import { doc, getDoc, updateDoc } from "firebase/firestore"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { db } from "../firebase/firebase-config"
import BlogForm from "../components/BlogForm"
import { useContext } from "react"
import { UserContext } from "../context/UserContext"
import toast from "react-hot-toast"

export default function EditBlog(){
  const {id}=useParams()
  const [editingblog,setEditingBlog]=useState(null)
  const navigate=useNavigate()
  const [loading,setLoading]=useState(true)
  const {user}=useContext(UserContext)

  useEffect(()=>{
    const fetchBlog=async ()=>{
      const blog=await getDoc(doc(db,'blogs',id))
      const blogData={id,...blog.data()}
      setEditingBlog(blogData)
      if (user && blogData.userId !== user.uid) {
        navigate('/blog')
        return
      }
      setLoading(false)
    }
    fetchBlog()
  },[id])

  const onSubmit=async (data)=>{
    await updateDoc(doc(db,'blogs',id),{
      title:data.title,
      content:data.content
    })
    toast.success("Blog updated successfully")
    navigate('/blog')
  }
  if(loading) return <p>Loading edit page.....</p>
  return (
    <BlogForm onSubmit={onSubmit} btnText="Edit Blog" blogData={editingblog}/>
  )
}