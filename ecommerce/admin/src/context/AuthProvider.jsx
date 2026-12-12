import { createContext, useState, useEffect } from 'react'
import api from "../api/axiosInstance"
import { toast } from 'sonner';

const AuthContext = createContext();
export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    async function checkAuth() {
        try {
            setLoading(true)
            const response = await api.get("user/check-auth");
            if (response.data.success) {
                setUser(response.data.user);
            }
        } catch (err) {
            setUser(null);
            console.error("Error checking auth:", err);
        } finally {
            setLoading(false)
        }
    }


    async function login(credentials) {
        try {
            const response = await api.post("user/login", credentials);
            if (response.data.success) {
                setUser(response.data.user);
                return response.data;
            }
        } catch (err) {
            console.error("Error logging in:", err.response.data);
            return { success: false, error: err.response.data.message };
        }
    }

    useEffect(() => {
        checkAuth();
    }, [])

    return (
        <AuthContext.Provider value={{ user, loading, isAuthenticated: Boolean(user), login }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext }
