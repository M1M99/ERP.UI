import { useContext } from "react";
import { context } from "../context/AppContext";
import axios from "axios";
import { token } from "../helpers/GetToken";
import CardShop from './../components/card/ShopCart'
import { useNavigate } from "react-router-dom";
export default function CartPage() {
  const { cart, clearCart, user,setCart } = useContext(context);
  const navigator = useNavigate()
  const handleSubmitOrder = async () => {
    if (!user) return alert("Please login first.");

    const items = cart.map(item => ({
      product_id: item.id,
      quantity: item.quantity,
    }));

    try {
      await axios.post(
        "http://localhost:8000/api/orders",
        {
          customer_id: user.id,
          items
        },
        { headers: { Authorization: `Bearer ${token}` } }
      ).then(navigator('/payment'));
      alert("Order submitted!");
      clearCart();
    } catch (error) {
      console.error(error);
      alert("Failed to submit order");
    }
  };
  const cartItems = cart.map(item => ({
    ...item,
    totalPrice: item.quantity * item.price
  }));

  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    ));
  };

  const total = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <div className="my-10">
      <div className="flex flex-row gap-10 justify-center">
        {cart.map(item => (
          <div key={item.id} className="mb-10" >
            <CardShop product={item}
              onIncrease={() => increaseQuantity(item.id)}
              onDecrease={() => decreaseQuantity(item.id)}
            />
            {/* {item.name} x {item.quantity} = ${item.price * item.quantity}
          {console.log(item)}
          <img src={`http://localhost:8000${item.images[0].url}`} width={200} height={200} alt="Image"></img> */}
          </div>
        ))}
      </div>
      <p>Total : {total}$</p>
      <p>Total Product : {totalQuantity}</p>
      <button onClick={handleSubmitOrder} disabled={!user ? true : false} className="mt-4 disabled:text-gray-500 cursor-pointer bg-cyan-800 text-white px-4 py-2 rounded">
        Submit Order
      </button>
    </div>
  );
}
