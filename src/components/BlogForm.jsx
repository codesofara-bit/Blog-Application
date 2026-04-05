import { useEffect } from "react"
import { useForm } from "react-hook-form"

export default function BlogForm({btnText,onSubmit,blogData}){
    const {register,handleSubmit,reset,formState:{isSubmitting,errors}}=useForm()
    useEffect(()=>{
        if(blogData){
            reset({title:blogData.title,content:blogData.content})
        }
    },[blogData])
    return(
        <form onSubmit={handleSubmit(onSubmit)} className="form-container">
            <div className="form-group">
                <label>Title</label>
                <input type="text" placeholder="Enter title of blog" {...register("title",{
                    required:"Title is required"
                })}/>
                {errors.title && <p style={{color:"red"}}>{errors.title.message}</p>}
            </div>
            <div className="form-group">
                <label>Content</label>
                <textarea placeholder="Ener the content of blog" {...register("content",{
                    required:"Content is required"
                })}/>
                {errors.content && <p style={{color:"red"}}>{errors.content.message}</p>}
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-primary">{btnText}</button>
        </form>
    )
}