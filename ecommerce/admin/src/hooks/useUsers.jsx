
import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

function useUsers() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [users, setUsers] = useState([]);

    async function fetchUsers() {
        try {
            setLoading(true);

            const response = await api.get("user");
            console.log(response)

            if (response.data.success) {
                setUsers(response.data.users);
            }

        } catch (error) {
            setError(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    return {
        loading,
        error,
        data: users
    };
}

export default useUsers;
