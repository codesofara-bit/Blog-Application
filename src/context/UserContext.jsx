import { createContext, useEffect, useState } from "react";
import { db, auth } from "../firebase/firebase-config";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export const UserContext=createContext()

export const UserProvider=({children})=>{
    const [user,setUser]=useState(null)
    const [loading,setLoading]=useState(true)

    useEffect(()=>{
        const unsubscribe= onAuthStateChanged(auth,async (currentUser)=>{
            if(currentUser){
                const userRef=doc(db,'users',currentUser.uid)
                const snap= await getDoc(userRef)
                if(snap.exists()){
                    setUser({uid:currentUser.uid,...snap.data()})
                }
                else{
                    setUser(null)
                }
                setLoading(false)
            }
            else{
                setUser(null)
                setLoading(false)
            }
        })
        return ()=>unsubscribe()
    },[])
    return (
        <UserContext.Provider value={{user,loading}}>
            {children}
        </UserContext.Provider>
    )
}