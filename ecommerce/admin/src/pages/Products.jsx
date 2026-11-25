
import React, { useEffect, useState } from "react";

const initialForm = {
    name: "",
    sku: "",
    description: "",
    category: "",
    price: "",
    discountPrice: "",
    color: "",
    sizes: [],
    stock: true,
    status: true,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    isSale: false,
};

const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"];

export default function ProductForm({
    categories = [],
    onSubmit,
    isSubmitting = false,
}) {
    const [form, setForm] = useState(initialForm);
    const [thumbnail, setThumbnail] = useState(null);
    const [images, setImages] = useState([]);
    const [thumbnailPreview, setThumbnailPreview] = useState("");
    const [imagePreviews, setImagePreviews] = useState([]);

    useEffect(() => {
        if (!thumbnail) {
            setThumbnailPreview("");
            return;
        }

        const url = URL.createObjectURL(thumbnail);
        setThumbnailPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [thumbnail]);

    useEffect(() => {
        const urls = images.map((image) =>
            URL.createObjectURL(image)
        );

        setImagePreviews(urls);

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [images]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSizeToggle = (size) => {
        setForm((prev) => ({
            ...prev,
            sizes: prev.sizes.includes(size)
                ? prev.sizes.filter((item) => item !== size)
                : [...prev.sizes, size],
        }));
    };

    const handleGalleryUpload = (e) => {
        const selectedFiles = Array.from(e.target.files || []);

        setImages((prev) => [
            ...prev,
            ...selectedFiles,
        ].slice(0, 4));

        e.target.value = "";
    };

    const removeImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!thumbnail) {
            alert("Please select a product thumbnail");
            return;
        }

        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                formData.append(key, JSON.stringify(value));
            } else {
                formData.append(key, String(value));
            }
        });

        formData.append("thumbnail", thumbnail);

        images.forEach((image) => {
            formData.append("images", image);
        });

        onSubmit?.(formData);
    };

    const cardStyle =
        "bg-white border border-gray-200 rounded-2xl p-5 shadow-sm";

    const labelStyle =
        "block text-sm font-medium text-gray-700 mb-2";

    const inputStyle =
        "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 transition";

    const helperStyle =
        "text-xs text-gray-500 mt-1.5";

    const sectionTitle =
        "text-base font-semibold text-gray-800 mb-5";

    const toggleFields = [
        { name: "isFeatured", label: "Featured Product" },
        { name: "isNewArrival", label: "New Arrival" },
        { name: "isBestSeller", label: "Best Seller" },
        { name: "isSale", label: "On Sale" },
    ];

    return (
        <form onSubmit={handleSubmit} className="w-full">

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                {/* LEFT COLUMN */}
                <div className="lg:col-span-2 space-y-5">

                    {/* GENERAL */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>General</h2>

                        <div className="space-y-5">

                            <div>
                                <label className={labelStyle}>
                                    Product Name <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter product name"
                                    className={inputStyle}
                                    required
                                />

                                <p className={helperStyle}>
                                    A product name is required and should be unique.
                                </p>
                            </div>

                            <div>
                                <label className={labelStyle}>
                                    SKU <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="sku"
                                    value={form.sku}
                                    onChange={handleChange}
                                    placeholder="e.g. TSHIRT-001"
                                    className={inputStyle}
                                    required
                                />

                                <p className={helperStyle}>
                                    Enter a unique product identification code.
                                </p>
                            </div>

                            <div>
                                <label className={labelStyle}>
                                    Description <span className="text-red-500">*</span>
                                </label>

                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Write product description..."
                                    rows={5}
                                    className={inputStyle + " resize-y"}
                                    required
                                />

                                <p className={helperStyle}>
                                    Add a detailed description of your product.
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* MEDIA */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>Media</h2>

                        <label className="flex flex-col items-center justify-center w-full min-h-44 border border-dashed border-teal-700 rounded-lg bg-[#e0e9e7] hover:bg-[#d8e7e4] cursor-pointer transition p-6">

                            <svg
                                className="w-10 h-10 text-teal-700 mb-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 16.5V19a2 2 0 002 2h12a2 2 0 002-2v-2.5M12 15V3m0 0L7 8m5-5l5 5"
                                />
                            </svg>

                            <span className="text-sm font-medium text-gray-600">
                                Drop files or select file
                            </span>

                            <span className="text-xs text-gray-500 mt-2">
                                Upload up to 4 product images
                            </span>

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/jpg"
                                multiple
                                onChange={handleGalleryUpload}
                                className="hidden"
                            />
                        </label>

                        <p className={helperStyle}>
                            Supported formats: JPG, JPEG and PNG. Maximum 4 images.
                        </p>

                        {imagePreviews.length > 0 && (
                            <div className="mt-5">
                                <h3 className="text-sm font-medium mb-3">
                                    Gallery Images ({images.length}/4)
                                </h3>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {imagePreviews.map((preview, index) => (
                                        <div
                                            key={index}
                                            className="relative border rounded-lg overflow-hidden group"
                                        >
                                            <img
                                                src={preview}
                                                alt={`Product ${index + 1}`}
                                                className="w-full h-28 object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs"
                                            >
                                                X
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>

                    {/* PRICING */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>Pricing</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className={labelStyle}>
                                    Regular Price *
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    value={form.price}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelStyle}>
                                    Discount Price
                                </label>

                                <input
                                    type="number"
                                    name="discountPrice"
                                    value={form.discountPrice}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                    className={inputStyle}
                                />

                                <p className={helperStyle}>
                                    Optional discounted selling price.
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* VARIATIONS */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>Variations</h2>

                        <div className="mb-5">
                            <label className={labelStyle}>Product Color *</label>

                            <input
                                type="text"
                                name="color"
                                value={form.color}
                                onChange={handleChange}
                                placeholder="e.g. Black, White, Blue"
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelStyle}>Available Sizes</label>

                            <div className="flex flex-wrap gap-3 mt-3">
                                {availableSizes.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => handleSizeToggle(size)}
                                        className={`px-5 py-2 rounded-lg border text-sm transition ${
                                            form.sizes.includes(size)
                                                ? "bg-teal-700 text-white border-teal-700"
                                                : "bg-white text-gray-700 border-gray-300 hover:border-teal-600"
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>

                            <p className={helperStyle}>
                                Select all sizes available for this product.
                            </p>
                        </div>
                    </section>

                </div>

                {/* RIGHT COLUMN */}
                <div className="space-y-5">

                    {/* THUMBNAIL */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>Thumbnail</h2>

                        <label className="flex flex-col items-center justify-center w-full h-36 border border-dashed border-teal-700 rounded-lg bg-[#e0e9e7] hover:bg-[#d8e7e4] cursor-pointer overflow-hidden">

                            {thumbnailPreview ? (
                                <img
                                    src={thumbnailPreview}
                                    alt="Thumbnail preview"
                                    className="w-full h-full object-contain"
                                />
                            ) : (
                                <>
                                    <span className="text-sm text-gray-600">
                                        Drop or select file
                                    </span>

                                    <span className="text-xs text-gray-500 mt-2">
                                        Browse through your machine
                                    </span>
                                </>
                            )}

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/jpg"
                                onChange={(e) =>
                                    setThumbnail(e.target.files?.[0] || null)
                                }
                                className="hidden"
                            />
                        </label>

                        <p className={helperStyle}>
                            Set the product thumbnail image. Only JPG, JPEG and PNG files are accepted.
                        </p>

                        {thumbnail && (
                            <p className="text-xs text-teal-700 mt-2 break-all">
                                {thumbnail.name}
                            </p>
                        )}
                    </section>

                    {/* STATUS */}
                    <section className={cardStyle}>
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-base font-semibold text-gray-800">
                                Status
                            </h2>

                            <span className={`w-2.5 h-2.5 rounded-full ${
                                form.status ? "bg-green-500" : "bg-red-500"
                            }`} />
                        </div>

                        <select
                            name="status"
                            value={String(form.status)}
                            onChange={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    status: e.target.value === "true"
                                }))
                            }
                            className={inputStyle}
                        >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>

                        <p className={helperStyle}>
                            Set the product visibility status.
                        </p>
                    </section>

                    {/* PRODUCT DETAILS */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>Product Details</h2>

                        <div className="space-y-5">

                            <div>
                                <label className={labelStyle}>
                                    Categories *
                                </label>

                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    className={inputStyle}
                                    required
                                >
                                    <option value="">Select Category</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category._id}
                                            value={category._id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                <p className={helperStyle}>
                                    Assign this product to a category.
                                </p>
                            </div>

                            <div className="border-t pt-4">
                                <h3 className="text-sm font-semibold text-gray-800 mb-4">
                                    Inventory
                                </h3>

                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm text-gray-700">
                                        In Stock
                                    </span>

                                    <input
                                        type="checkbox"
                                        name="stock"
                                        checked={form.stock}
                                        onChange={handleChange}
                                        className="w-4 h-4 accent-teal-700"
                                    />
                                </label>
                            </div>

                        </div>
                    </section>

                    {/* PRODUCT FLAGS */}
                    <section className={cardStyle}>
                        <h2 className={sectionTitle}>Product Features</h2>

                        <div className="space-y-4">
                            {toggleFields.map((field) => (
                                <label
                                    key={field.name}
                                    className="flex items-center justify-between cursor-pointer"
                                >
                                    <span className="text-sm text-gray-700">
                                        {field.label}
                                    </span>

                                    <input
                                        type="checkbox"
                                        name={field.name}
                                        checked={form[field.name]}
                                        onChange={handleChange}
                                        className="w-4 h-4 accent-teal-700"
                                    />
                                </label>
                            ))}
                        </div>
                    </section>

                    {/* SUBMIT */}
                    <div className="flex flex-col gap-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white py-3 rounded-lg text-sm font-semibold transition"
                        >
                            {isSubmitting ? "Creating Product..." : "Create Product"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setForm(initialForm);
                                setThumbnail(null);
                                setImages([]);
                            }}
                            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg text-sm font-medium transition"
                        >
                            Reset Form
                        </button>
                    </div>

                </div>
            </div>
        </form>
    );
}
