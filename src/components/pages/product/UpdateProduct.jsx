import React, { useEffect, useState } from "react";
import axios from "axios";
import { token } from "../../../helpers/GetToken";
import { useNavigate, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft, Box, CheckCircle2, DollarSign, Hash, ImageIcon, Loader2, Package, Upload } from "lucide-react";

export default function ProductUpdate() {
    const { productId } = useParams();
    const [productData, setProductData] = useState({
        name: "",
        sku: "",
        price: 0,
        stock_quantity: 0,
        is_active: true,
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const navigator = useNavigate()
    useEffect(() => {
        async function fetchProduct() {
            try {
                setFetchLoading(true);
                const res = await fetch(`http://localhost:8000/api/products/${productId}`);
                const data = await res.json();
                setProductData({
                    name: data.name,
                    sku: data.sku,
                    price: data.price,
                    stock_quantity: data.stock_quantity,
                    is_active: data.is_active,
                });
                if (data.image_url) {
                    setImagePreview(data.image_url);
                }
            } catch {
                setError("Failed to load product data");
            } finally {
                setFetchLoading(false);
            }
        }
        fetchProduct();
    }, [productId]);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setProductData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
        setSuccessMsg("");
    }

    function handleFileChange(e) {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccessMsg("");

        try {
            const formData = new FormData();
            formData.append("name", productData.name);
            formData.append("sku", productData.sku);
            formData.append("price", String(productData.price));
            formData.append("stock_quantity", String(productData.stock_quantity));
            formData.append("is_active", String(productData.is_active));
            if (imageFile) {
                formData.append("image", imageFile);
            }

            const token = localStorage.getItem("token");
            await fetch(`http://localhost:8000/api/products/${productId}`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            setSuccessMsg("Product updated successfully!");
            navigator(`/products/${productId}`)
            setTimeout(() => setSuccessMsg(""), 5000);
        } catch (err) {
            console.error(err);
            setError("Failed to update product. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (fetchLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                    <p className="text-slate-600 font-medium">Loading product...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <button className="group flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8 transition-colors" onClick={() => navigator(`/products/${productId}`)}>
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Products</span>
                </button>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-10">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-white/20 backdrop-blur-sm p-2.5 rounded-xl">
                                <Package className="w-7 h-7 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold text-white">Update Product</h1>
                        </div>
                        <p className="text-blue-100 ml-14">Edit product information and inventory details</p>
                    </div>

                    {error && (
                        <div className="mx-8 mt-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 animate-in slide-in-from-top-2 duration-300">
                            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <p className="text-red-800 font-medium">{error}</p>
                        </div>
                    )}

                    {successMsg && (
                        <div className="mx-8 mt-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3 animate-in slide-in-from-top-2 duration-300">
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <p className="text-green-800 font-medium">{successMsg}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="p-8 space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                        <Package className="w-4 h-4 text-blue-600" />
                                        Product Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={productData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-900 placeholder-slate-400"
                                        placeholder="Enter product name"
                                    />
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                        <Hash className="w-4 h-4 text-blue-600" />
                                        SKU
                                    </label>
                                    <input
                                        type="text"
                                        name="sku"
                                        value={productData.sku}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-900 placeholder-slate-400"
                                        placeholder="SKU-12345"
                                    />
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                        <DollarSign className="w-4 h-4 text-blue-600" />
                                        Price
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
                                        <input
                                            type="number"
                                            step="0.01"
                                            name="price"
                                            value={productData.price}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-8 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-900"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                        <Box className="w-4 h-4 text-blue-600" />
                                        Stock Quantity
                                    </label>
                                    <input
                                        type="number"
                                        name="stock_quantity"
                                        value={productData.stock_quantity}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-900"
                                        placeholder="0"
                                    />
                                </div>

                                <div className="pt-2">
                                    <label className="relative inline-flex items-center cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            name="is_active"
                                            checked={productData.is_active}
                                            onChange={handleChange}
                                            className="sr-only peer"
                                        />
                                        <div className="w-14 h-7 bg-slate-300 peer-focus:ring-4 peer-focus:ring-blue-500/20 rounded-full peer peer-checked:after:translate-x-7 rtl:peer-checked:after:-translate-x-7 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                                        <span className="ms-3 text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                                            Active Product
                                        </span>
                                    </label>
                                    <p className="text-xs text-slate-500 mt-2 ml-16">Product will be visible to customers</p>
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                                    <ImageIcon className="w-4 h-4 text-blue-600" />
                                    Product Image
                                </label>

                                <div className="relative group">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="image-upload"
                                    />
                                    <label
                                        htmlFor="image-upload"
                                        className="block w-full aspect-square border-3 border-dashed border-slate-300 rounded-2xl hover:border-blue-500 transition-all cursor-pointer overflow-hidden bg-slate-50 hover:bg-slate-100"
                                    >
                                        {imagePreview ? (
                                            <div className="relative w-full h-full">
                                                <img
                                                    src={imagePreview}
                                                    alt="Product preview"
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-xl px-4 py-2 flex items-center gap-2">
                                                        <Upload className="w-4 h-4 text-blue-600" />
                                                        <span className="text-sm font-medium text-slate-700">Change Image</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center h-full gap-3 px-6">
                                                <div className="bg-blue-100 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                                                    <Upload className="w-8 h-8 text-blue-600" />
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-sm font-semibold text-slate-700 mb-1">Upload product image</p>
                                                    <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
                                                </div>
                                            </div>
                                        )}
                                    </label>
                                </div>
                                <p className="text-xs text-slate-500 mt-3">Recommended: Square image, at least 800x800px</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Updating Product...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle2 className="w-5 h-5" />
                                        Update Product
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                className="px-8 py-4 border-2 border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

