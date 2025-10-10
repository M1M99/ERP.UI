import { useContext, useState } from "react";
import axios from "axios";
import { Camera } from "lucide-react";
import {context} from '../../../context/AppContext'
function UpdateUser({ userProp, onUpdate, onCancel }) {
    const [fullName, setFullName] = useState(userProp.full_name);
    const [profileImage, setProfileImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const {user,setUser} = useContext(context)

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const token = localStorage.getItem('token');

        const formData = new FormData();
        formData.append('full_name', fullName);
        if (profileImage) formData.append('profile_image', profileImage);

        try {
            const res = await axios.put('http://localhost:8000/api/auth/update-profile', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                }
            });
            onUpdate(res.data);
            setUser(res.data)
            console.log(res.data)
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.detail || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto">
            <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="px-4 py-2 rounded-xl text-green-800 font-bold border-blue-500 border-2"
                placeholder="Full Name"
            />
            <div className="relative">
                <img
                    src={profileImage ? URL.createObjectURL(profileImage) : `http://localhost:8000/${userProp.profile_image_url}`}
                    alt={userProp.full_name}
                    className="mx-auto w-40 h-40 rounded-full border-8 border-slate-800 object-cover shadow-2xl"
                />
                <label className="absolute bottom-0 left-47 bg-blue-600 p-2 rounded-full cursor-pointer">
                    <Camera className="w-6 h-6 text-white" />
                    <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={e => setProfileImage(e.target.files[0])}
                    />
                </label>
            </div>
            <div className="flex gap-4 justify-center mt-4">
                <button
                    type="submit"
                    className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-500 transition"
                    disabled={loading}
                >
                    {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-500 transition"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default UpdateUser;
