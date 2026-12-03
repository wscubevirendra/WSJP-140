import React from 'react'
import { useParams , useNavigate} from 'react-router-dom';
import { toast } from 'sonner';
import api from '../api/axiosInstance';

export default function UploadImages() {
    const { id } = useParams();
    const navigate=useNavigate();
    async function submitHandler(event) {
        try {
            event.preventDefault();
            const formData = new FormData();
            for (let image of event.target.images.files) {
                formData.append("images", image)
            }

            const response = await api.post(
                `product/upload-images/${id}`,
                formData
            );
            
            console.log(response,"response")

            if (response.data.success) {
                toast.success(response.data.message);
                navigate("/admin/products");
            }
        
        } catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        }
    }

    return (
        <form onSubmit={submitHandler} >
            <input type="file" name="images" multiple />
            <button type="submit">Save</button>
        </form>
    )
}
