import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Mail, Phone, Calendar, User, MessageCircle } from "lucide-react";
import { context } from "../context/AppContext";
import { token } from "../helpers/GetToken";

function AdminContactMessages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(context);
    useEffect(() => {
        if (!user || user.role !== "admin") {
            setLoading(false);
            return;
        }

        axios
            .get("http://localhost:8000/api/contact/", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => setMessages(res.data))
            .catch((err) => {
                console.error(err);
                alert("Failed to load messages");
            })
            .finally(() => setLoading(false));
    }, [user, token]);

    if (loading) return <div className="text-center mt-10 text-gray-500">Loading...</div>;

    if (!user || user.role !== "admin") {
        return (
            <div className="text-center mt-10 text-red-500 text-lg font-semibold">
                 You do not have permission to view this page.
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-6 text-gray-800 flex flex-row justify-center gap-4 items-center"><MessageCircle></MessageCircle> Contact Messages</h1>

            {messages.length === 0 ? (
                <div className="text-center text-gray-500">No messages found.</div>
            ) : (
                <div className="grid gap-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className="bg-white rounded-xl shadow p-5 border border-gray-100 mx-6">
                            <div className="flex justify-between items-center mb-2">
                                <h2 className="text-lg font-bold">{msg.subject}</h2>
                                <span className="text-sm text-gray-500 flex items-center">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {new Date(msg.created_at).toLocaleString()}
                                </span>
                            </div>
                            <p className="text-gray-700 mb-3">{msg.message}</p>
                            <div className="text-sm text-gray-600 flex flex-col sm:flex-row sm:gap-6">
                                <span><User className="w-4 h-4 inline mr-1" />{msg.full_name}</span>
                                <span><Mail className="w-4 h-4 inline mr-1" />{msg.email}</span>
                                {msg.phone && <span><Phone className="w-4 h-4 inline mr-1" />{msg.phone}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminContactMessages;
