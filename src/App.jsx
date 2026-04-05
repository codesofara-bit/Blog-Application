import { RouterProvider } from "react-router-dom";
import { useContext } from "react";
import { createBrowserRouter, createRoutesFromElements, Navigate, Route } from "react-router-dom"
import { UserContext } from "./context/UserContext";
import RootLayout from "./layout/RootLayout";
import BlogList from "./pages/BlogList";
import BlogLayout from "./layout/BlogLayout";
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import { Toaster } from "react-hot-toast"



export default function App(){
    const ProtectedRoute=({children})=>{
        const {user,loading}=useContext(UserContext)
        if(loading) return <p>Loading....</p>
        if(!user){
        return <Navigate to='/signin' replace/>
        }
        return children;
    }

    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/" element={<RootLayout />}>
                <Route index element={<Navigate to="/blog" replace />} />
                <Route path="signup" element={<SignUp />} />
                <Route path="signin" element={<SignIn />} />
                <Route path="blog" element={<BlogLayout />} >
                    <Route index element={<BlogList/>}/>
                    <Route path="add" element={
                        <ProtectedRoute>
                            <AddBlog/>
                        </ProtectedRoute>}/>
            
                    <Route path="edit/:id" element={
                        <ProtectedRoute>
                            <EditBlog />
                        </ProtectedRoute>}/>
                </Route>
            </Route>
        )
    );
    return (
        <>
            <RouterProvider router={router}/>
            <Toaster position="top-right" />
        </>
    )
}