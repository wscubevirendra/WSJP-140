import { useState, useEffect } from "react";
import api from "../api/axiosInstance";


function useCategory() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categories, setCategories] = useState([]);

    async function fetchCategories() {
        try {
            setLoading(true)
            const response = await api.get("category");
            if (response.data.success) {
                setCategories(response.data.categories);
            }
        } catch (error) {
            setError(error.response.data)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCategories();
    }, [])


    return {
        loading,
        error,
        data: categories
    }

}

export default useCategory;