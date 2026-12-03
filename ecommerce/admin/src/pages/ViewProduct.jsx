
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaEdit,
    FaBox,
    FaTag,
    FaLayerGroup,
    FaCalendarAlt,
    FaStar,
    FaSpinner,
    FaImage,
    FaCheckCircle,
    FaTimesCircle
} from "react-icons/fa";

import api from "../api/axiosInstance";

export default function ViewProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeImage, setActiveImage] = useState("");

    // Fetch Product Details
    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(`/product/${id}`);

            const data =
                response.data.product ||
                response.data.data;

            if (!data) {
                throw new Error("Product not found");
            }

            setProduct(data);
            setActiveImage(
                data.thumbnail ||
                data.image ||
                ""
            );

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Unable to fetch product details."
            );
        } finally {
            setLoading(false);
        }
    };

    // Format Currency
    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(price || 0);
    };

    // Status Badge
    const StatusBadge = ({ active, label }) => (
        <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                active
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
            }`}
        >
            {label}: {active ? "Yes" : "No"}
        </span>
    );

    // Loading State
    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center">
                    <FaSpinner className="animate-spin mx-auto text-orange-500 text-3xl" />
                    <p className="text-gray-500 mt-3">
                        Loading product details...
                    </p>
                </div>
            </div>
        );
    }

    // Error State
    if (error || !product) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center bg-white p-8 rounded-xl border max-w-md">
                    <FaBox className="mx-auto text-gray-300 text-5xl" />

                    <h2 className="text-xl font-bold mt-4 text-gray-800">
                        Product Not Found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        {error || "Product does not exist."}
                    </p>

                    <button
                        onClick={() => navigate("/admin/products")}
                        className="mt-5 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
                    >
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    // Product Images
    const images = [
        product.thumbnail || product.image,
        ...(product.images || [])
    ].filter(Boolean);

    const currentPrice =
        product.finalPrice ??
        product.discountPrice ??
        product.price;

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">

            {/* ================= HEADER ================= */}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                <div>
                    <button
                        onClick={() => navigate("/admin/products")}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500 mb-3"
                    >
                        <FaArrowLeft />
                        Back to Products
                    </button>

                    <h1 className="text-2xl font-bold text-gray-800">
                        Product Details
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        View complete product information
                    </p>
                </div>

                <button
                    onClick={() =>
                        navigate(`/admin/products/edit/${id}`)
                    }
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-medium transition"
                >
                    <FaEdit />
                    Edit Product
                </button>

            </div>

            {/* ================= MAIN SECTION ================= */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* PRODUCT IMAGES */}

                <div className="bg-white rounded-xl border border-gray-200 p-5">

                    <div className="bg-gray-50 rounded-lg h-[350px] flex items-center justify-center overflow-hidden">

                        {activeImage ? (
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="w-full h-full object-contain"
                            />
                        ) : (
                            <FaImage className="text-gray-300 text-6xl" />
                        )}

                    </div>

                    {/* Image Gallery */}

                    <div className="flex gap-3 mt-4 flex-wrap">

                        {images.map((image, index) => (
                            <button
                                key={`${image}-${index}`}
                                onClick={() => setActiveImage(image)}
                                className={`w-20 h-20 rounded-lg border-2 overflow-hidden ${
                                    activeImage === image
                                        ? "border-orange-500"
                                        : "border-gray-200"
                                }`}
                            >
                                <img
                                    src={image}
                                    alt={`Product ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}

                    </div>

                </div>

                {/* BASIC PRODUCT DETAILS */}

                <div className="bg-white rounded-xl border border-gray-200 p-6">

                    {/* Product Badges */}

                    <div className="flex flex-wrap gap-2 mb-5">

                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                product.isInStock
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                            }`}
                        >
                            {product.isInStock
                                ? "In Stock"
                                : "Out of Stock"}
                        </span>

                        {product.isFeatured && (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                                Featured
                            </span>
                        )}

                        {product.isBestSeller && (
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs">
                                Best Seller
                            </span>
                        )}

                        {product.isNewArrival && (
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                                New Arrival
                            </span>
                        )}

                        {product.isSale && (
                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">
                                On Sale
                            </span>
                        )}

                    </div>

                    {/* Name */}

                    <h2 className="text-2xl font-bold text-gray-800">
                        {product.name}
                    </h2>

                    <p className="text-sm text-gray-400 mt-2">
                        SKU: {product.sku || "N/A"}
                    </p>

                    {/* Pricing */}

                    <div className="border-y border-gray-100 py-5 my-5">

                        <div className="flex items-center gap-3 flex-wrap">

                            <h3 className="text-3xl font-bold text-orange-500">
                                {formatPrice(currentPrice)}
                            </h3>

                            {product.price > currentPrice && (
                                <span className="text-lg text-gray-400 line-through">
                                    {formatPrice(product.price)}
                                </span>
                            )}

                        </div>

                        <div className="mt-3 space-y-2">

                            <p className="text-sm text-gray-500">
                                Original Price:
                                <span className="font-semibold text-gray-800 ml-2">
                                    {formatPrice(product.price)}
                                </span>
                            </p>

                            <p className="text-sm text-gray-500">
                                Discount Price:
                                <span className="font-semibold text-gray-800 ml-2">
                                    {formatPrice(product.discountPrice)}
                                </span>
                            </p>

                        </div>

                    </div>

                    {/* Description */}

                    <div>
                        <h3 className="font-semibold text-gray-800 mb-2">
                            Description
                        </h3>

                        <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
                            {product.description ||
                                "No description available."}
                        </p>
                    </div>

                    {/* Category */}

                    <div className="mt-6 pt-5 border-t border-gray-100">

                        <div className="flex items-center gap-3">

                            <FaLayerGroup className="text-orange-500 text-xl" />

                            <div>
                                <p className="text-xs text-gray-400">
                                    Category
                                </p>

                                <p className="font-medium text-gray-800">
                                    {product.category?.name || "N/A"}
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= ADDITIONAL DETAILS ================= */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

                {/* PRODUCT INFORMATION */}

                <div className="bg-white border border-gray-200 rounded-xl p-6">

                    <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                        <FaBox className="text-orange-500" />
                        Product Information
                    </h3>

                    <div className="space-y-4">

                        <Info
                            label="Product Name"
                            value={product.name}
                        />

                        <Info
                            label="SKU"
                            value={product.sku}
                        />

                        <Info
                            label="Slug"
                            value={product.slug}
                        />

                        <Info
                            label="Category"
                            value={product.category?.name}
                        />

                        <Info
                            label="Color"
                            value={product.color}
                        />

                        <Info
                            label="Sizes"
                            value={
                                Array.isArray(product.sizes)
                                    ? product.sizes.join(", ")
                                    : product.sizes
                            }
                        />

                    </div>

                </div>

                {/* PRODUCT FEATURES */}

                <div className="bg-white border border-gray-200 rounded-xl p-6">

                    <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                        <FaStar className="text-orange-500" />
                        Product Features
                    </h3>

                    <div className="flex flex-wrap gap-3">

                        <StatusBadge
                            active={product.isInStock}
                            label="In Stock"
                        />

                        <StatusBadge
                            active={product.isFeatured}
                            label="Featured"
                        />

                        <StatusBadge
                            active={product.isNewArrival}
                            label="New Arrival"
                        />

                        <StatusBadge
                            active={product.isBestSeller}
                            label="Best Seller"
                        />

                        <StatusBadge
                            active={product.isSale}
                            label="Sale Product"
                        />

                    </div>

                </div>

            </div>

            {/* ================= RECORD INFORMATION ================= */}

            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-6">

                <h3 className="font-bold text-gray-800 mb-5 flex items-center gap-2">
                    <FaCalendarAlt className="text-orange-500" />
                    Record Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <Info
                        label="Created At"
                        value={
                            product.createdAt
                                ? new Date(
                                    product.createdAt
                                ).toLocaleString("en-IN")
                                : "N/A"
                        }
                    />

                    <Info
                        label="Last Updated"
                        value={
                            product.updatedAt
                                ? new Date(
                                    product.updatedAt
                                ).toLocaleString("en-IN")
                                : "N/A"
                        }
                    />

                </div>

            </div>

        </div>
    );
}

// ================= REUSABLE INFO COMPONENT =================

function Info({ label, value }) {
    return (
        <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-gray-100 pb-3">

            <span className="text-sm text-gray-500">
                {label}
            </span>

            <span className="text-sm font-medium text-gray-800 break-all">
                {value || "N/A"}
            </span>

        </div>
    );
}
