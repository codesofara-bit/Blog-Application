import './Modal.css'
export default function DeleteModal({modal,deleteHandler,blogId}){
    return (
        <div className="modalBackground" onClick={(e)=>{
            if(e.target.className==='modalBackground')
                modal(false)
        }}>
            <div className="modalContainer">
                <div className="title">
                    <h2>Delete Blog</h2>
                </div>
                <div className="body">
                    <p>Are you sure you want to delete the blog? This action cannot be undone!</p>
                </div>
                <div className="footer">
                    <button onClick={()=>{deleteHandler(blogId);modal(false)}}>Yes</button>
                    <button onClick={()=>modal(false)}>No</button>
                </div>
            </div>
        </div>
    )
}