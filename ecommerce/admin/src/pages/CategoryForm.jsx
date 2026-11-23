
import React, { useEffect, useState } from "react";
import {
    FiArrowLeft,
    FiSave,
    FiUploadCloud,
    FiImage,
} from "react-icons/fi";

import { toast } from "sonner";
import { useParams, useNavigate } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import api from "../api/axiosInstance";

export default function CategoryForm() {

    const { id } = useParams();
    const navigate = useNavigate();

    const isEdit = Boolean(id);


    const [form, setForm] = useState({
        name: "",
        image: null
    });

    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch Single Category
    async function fetchSingleCategory() {
        try {
            const response = await api.get(`category/${id}`);

            if (response.data.success) {

                const category = response.data.category;

                setForm({
                    name: category.name,
                    image: null
                });

                setPreview(category.image);
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch category"
            );
        }
    }

    useEffect(() => {
        if (isEdit) {
            fetchSingleCategory();
        }
    }, [id]);


    // Input Handler
    function inputHandler(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }


    // Image Handler
    function imageHandler(event) {
        const file = event.target.files[0];

        if (file) {
            setForm({
                ...form,
                image: file
            });

            setPreview(URL.createObjectURL(file));
        }
    }


    // Submit Handler
    async function submitHandler(event) {
        event.preventDefault();

        if (!form.name.trim()) {
            toast.error("Please enter category name");
            return;
        }

        if (!isEdit && !form.image) {
            toast.error("Please select category image");
            return;
        }

        const formData = new FormData();

        formData.append("name", form.name);

        if (form.image) {
            formData.append("image", form.image);
        }

        try {
            setLoading(true);

            let response;

            if (isEdit) {
                response = await api.put(
                    `category/update/${id}`,
                    formData
                );
            } else {
                response = await api.post(
                    "category/create",
                    formData
                );
            }

            if (response.data.success) {
                toast.success(response.data.message);

                navigate("/admin/categories");
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    }


    // Reset Handler
    function resetHandler() {
        setForm({
            name: "",
            image: null
        });

        setPreview("");
    }


    return (
        <div className="min-h-screen bg-[#f5f5f5] p-6">

            <PageHeader
                title={isEdit ? "Edit Category" : "Create Category"}
            />

            <div className="mx-auto mt-6 w-full">

                <div className="rounded-2xl border border-gray-200 bg-white">

                    {/* Form Header */}
                    <div className="border-b border-gray-200 p-6">

                        <h2 className="text-lg font-semibold text-gray-800">
                            Category Information
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {isEdit
                                ? "Update your category information."
                                : "Add a new category to your store."
                            }
                        </p>

                    </div>


                    {/* Form */}
                    <form onSubmit={submitHandler}>

                        <div className="space-y-6 p-6">

                            {/* Category Name */}
                            <div>

                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Category Name
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={form.name}
                                    onChange={inputHandler}
                                    placeholder="Enter category name"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#155e52]"
                                />

                            </div>


                            {/* Category Image */}
                            <div>

                                <label
                                    htmlFor="image"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Category Image

                                    {!isEdit && (
                                        <span className="ml-1 text-red-500">*</span>
                                    )}
                                </label>

                                <div className="rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">

                                    {preview ? (

                                        <img
                                            src={preview}
                                            alt="Category Preview"
                                            className="mx-auto h-40 w-40 rounded-xl object-cover"
                                        />

                                    ) : (

                                        <>
                                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
                                                <FiImage size={26} className="text-gray-500" />
                                            </div>

                                            <h3 className="mt-4 text-sm font-semibold text-gray-700">
                                                Upload Category Image
                                            </h3>

                                            <p className="mt-2 text-sm text-gray-500">
                                                Select an image for your category.
                                            </p>
                                        </>

                                    )}

                                    <label
                                        htmlFor="image"
                                        className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#155e52] px-5 py-2.5 text-sm font-semibold text-white"
                                    >
                                        <FiUploadCloud size={17} />

                                        {preview ? "Change Image" : "Browse Image"}

                                    </label>

                                    <input
                                        type="file"
                                        id="image"
                                        name="image"
                                        accept="image/*"
                                        onChange={imageHandler}
                                        className="hidden"
                                    />

                                </div>

                                {isEdit && (
                                    <p className="mt-2 text-xs text-gray-400">
                                        Leave the image unchanged if you don't want to update it.
                                    </p>
                                )}

                            </div>

                        </div>


                        {/* Form Footer */}
                        <div className="flex items-center justify-end gap-3 border-t border-gray-200 p-6">

                            <button
                                type="button"
                                onClick={() => navigate("/admin/categories")}
                                disabled={loading}
                                className="flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                            >
                                <FiArrowLeft size={17} />
                                Cancel
                            </button>


                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center gap-2 rounded-xl bg-[#155e52] px-5 py-3 text-sm font-semibold text-white hover:bg-[#10483f] disabled:opacity-50"
                            >
                                <FiSave size={17} />

                                {loading
                                    ? "Saving..."
                                    : isEdit
                                        ?
                                        "Update Category"
                                        : "Save Category"
                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}
