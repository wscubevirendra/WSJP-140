"use client"

import { useContext } from "react"
import { AuthContext } from "@/context/AuthProvider";

function useAuth() {
    const { isAuthenticated, user, loading,login } = useContext(AuthContext);
   
    return { isAuthenticated, user, loading,login }
}


export default useAuth;