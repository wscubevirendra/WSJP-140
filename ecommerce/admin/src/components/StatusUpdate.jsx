import React from 'react'
import api from '../api/axiosInstance'
import { toast } from 'sonner';

export default function StatusUpdate({ status, module }) {

    async function statusHandler() {
        try {
            const response = await api.patch(module);
            console.log(response.data)
            if (response.data.success) {
                toast.success(response.data.message);
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Internal Server Error"
            );
        }
    }

    return (
        <button
            onClick={statusHandler}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${status
                ? "bg-green-50 text-green-500"
                : "bg-red-50 text-red-500"
                }`}
        >
            {status ? "Active" : "Inactive"}
        </button>
    )
}
