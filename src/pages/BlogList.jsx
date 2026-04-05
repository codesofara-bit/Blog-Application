import { collection, deleteDoc, doc, getDocs, orderBy, query } from "firebase/firestore"
import { useContext, useEffect, useState } from "react"
import { db } from "../firebase/firebase-config"
import { UserContext } from "../context/UserContext"
import { useNavigate } from "react-router-dom"
import DeleteModal from "../components/DeleteModal"
import toast from "react-hot-toast"

export default function  BlogList () {
    const [blogs,setBlogs]=useState([])
    const [loading,setLoading]=useState(true)
    const {user}=useContext(UserContext)
    const navigate=useNavigate()
    const [isModalOpen,setIsModalOpen]=useState(false)
    const [deletingBlogId,setDeletingBlogId]=useState(null)

    useEffect(()=>{
      const fetchBlogs=async()=>{
        const q = query(collection(db,'blogs'), orderBy('createdAt','desc'))
        const snap = await getDocs(q)

        const blog=snap.docs.map(doc=>({id:doc.id,...doc.data()}))

        setBlogs(blog)
        setLoading(false)

      }
      fetchBlogs()
    },[])
    const deleteBlog=async(id)=>{
        await deleteDoc(doc(db,'blogs',id))
        toast.success("Blog deleted")
        setBlogs(prev=>prev.filter(blog=>blog.id!==id))
    }
  return (
    <div className="blog-list-page">
      {loading?<p>Loading....</p>:
      blogs.length>0?blogs.map(blog=>{
        return <div key={blog.id} className="blogList-card">
          
          <div className="card-header">
            <h2>{blog.title}</h2>
            <div className="card-actions">
              {user&&user.uid===blog.userId&&
                <>
                  <button onClick={()=>navigate(`/blog/edit/${blog.id}`)}>Edit Blog</button>
                  <button onClick={()=>{setDeletingBlogId(blog.id);setIsModalOpen(true)}}>Delete Blog</button>
                </>
              }
            </div>
          </div>
            <p className="blog-author">{blog.author}</p>
            <p className="blog-content">{blog.content}</p>
        </div>
      }):<p>No blogs yet</p>
      }
      {isModalOpen && <DeleteModal deleteHandler={deleteBlog} modal={setIsModalOpen} blogId={deletingBlogId}/>}
    </div>
  )
}

