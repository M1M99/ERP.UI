import React, { useState } from 'react';
import axios from 'axios';
import { token } from '../../helpers/GetToken';
import Form from './ImageForm';
import ButtonDelete from '../../helpers/DeleteButton';

function AddProductPage() {
    const [form, setForm] = useState({
        name: '',
        sku: '',
        price: 0,
        stock_quantity: 0,
        is_active: true,
    });

    const [imageFile, setImageFile] = useState(null);

    const handleInputChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (type === 'file') {
            setImageFile(files?.[0] || null);
        } else {
            setForm((prev) => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        for (const key in form) {
            formData.append(key, form[key]);
        }
        if (imageFile) {
            formData.append('image', imageFile);
        }
        try {
            const res = await axios.post('http://localhost:8000/api/products/with-image', formData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log('Product added:', res.data);
            setForm({
                name: '',
                sku: '',
                price: 0,
                stock_quantity: 0,
                is_active: true,
            });
            setImageFile(null);
        } catch (error) {
            console.error('Error adding product:', error);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md m-2">
            <h2 className="text-2xl font-bold mb-4">Add Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4 animate-fadeIn">
                <input
                    type="text"
                    name="name"
                    placeholder="Product name"
                    value={form.name}
                    onChange={handleInputChange}
                    className="w-full border rounded p-2"
                    required
                />
                <input
                    type="text"
                    name="sku"
                    placeholder="SKU"
                    value={form.sku}
                    onChange={handleInputChange}
                    className="w-full border rounded p-2"
                    required
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleInputChange}
                    className="w-full border rounded p-2"
                    required
                />
                <input
                    type="number"
                    name="stock_quantity"
                    placeholder="Stock Quantity"
                    value={form.stock_quantity}
                    onChange={handleInputChange}
                    className="w-full border rounded p-2"
                    required
                />
                <label className="inline-flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="is_active"
                        checked={form.is_active}
                        onChange={handleInputChange}
                    />
                    <span>Is Active</span>
                </label>
                {imageFile ? (
                    <div className="mt-0 flex flex-col flex-1 items-center animate-fadeIn">
                        <p className="text-sm text-gray-600">Preview:</p>
                        <img
                            src={URL.createObjectURL(imageFile)}
                            alt="Preview"
                            className="w-63 h-40 object-cover mt-2 rounded"
                        />
                        <section className='mt-3'>
                            <ButtonDelete onClick={() => setImageFile('')} />
                        </section>
                    </div>
                ) : <Form onFileChange={(file) => setImageFile(file)} />}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Add Product
                </button>
            </form>
        </div>
    );
}

export default AddProductPage;
