import axios from 'axios';
import { useContext } from 'react';
import { context } from '../context/AppContext';
import { token } from '../helpers/GetToken';

export default function Cart() {
    const { cart, setCart, user } = useContext(context);

    const handleSubmitOrder = async () => {
        if(cart.length === 0) return;
        const payload = { items: cart.map(p => ({ product_id: p.id, quantity: p.quantity })) };
        const res = await axios.post('http://localhost:8000/api/orders', payload, {
            headers: { Authorization: `Bearer ${token}` }
        });
        alert("Order submitted!");
        setCart([]);
    };

    return (
        <div>
            <h2>Cart</h2>
            {cart.map(item => (
                <div key={item.id}>{item.name} x {item.quantity}</div>
            ))}
            <button onClick={handleSubmitOrder}>Submit Order</button>
        </div>
    );
}
