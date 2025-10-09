import { useContext } from "react";
import { context } from "../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Package, CreditCard } from 'lucide-react';
import { token } from "../helpers/GetToken";
export default function CartPage() {
  const { cart, clearCart, user, setCart, theme } = useContext(context);
  const navigator = useNavigate()
  const handleSubmitOrder = async () => {
    if (!user) return alert("Please login first.");

    const items = cart.map(item => ({
      product_id: item.id,
      quantity: item.quantity,
    }));

    try {
      const response = await axios.post("http://localhost:8000/api/orders", {
        customer_id: user.id,
        items
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      navigator('/payment', { state: { orderId: response.data.order_id } });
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

  // const total = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  // const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  // return (
  //   <div className="my-10">
  //     <div className="flex flex-row gap-10 justify-center">
  //       {cart.map(item => (
  //         <div key={item.id} className="mb-10" >
  //           <CardShop product={item}
  //             onIncrease={() => increaseQuantity(item.id)}
  //             onDecrease={() => decreaseQuantity(item.id)}
  //           />
  //           {/* {item.name} x {item.quantity} = ${item.price * item.quantity}
  //         {console.log(item)}
  //         <img src={`http://localhost:8000${item.images[0].url}`} width={200} height={200} alt="Image"></img> */}
  //         </div>
  //       ))}
  //     </div>
  //     <p>Total : {total}$</p>
  //     <p>Total Product : {totalQuantity}</p>
  //     <button onClick={handleSubmitOrder} disabled={!user ? true : false} className="mt-4 disabled:text-gray-500 cursor-pointer bg-cyan-800 text-white px-4 py-2 rounded">
  //       Submit Order
  //     </button>
  //   </div>
  // );

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 15.00 : 0;
  const total = subtotal + tax + shipping;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`min-h-screen  ${theme == 'dark' ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100'} `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${theme == 'dark' ? 'text-white' : 'text-slate-900'} mb-2 tracking-tight`}>
                Shopping Orders
              </h1>
              <p className="text-slate-600 text-sm sm:text-base">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-200">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <span className="text-2xl font-bold text-slate-900">{totalItems}</span>
            </div>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear all items
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 sm:py-24">
            <div className="bg-white rounded-full p-6 shadow-lg mb-6">
              <ShoppingBag className="w-16 h-16 text-slate-300" />
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${theme == 'dark' ? 'text-white' : 'text-slate-900'} mb-3`}>Your cart is empty</h2>
            <p className="text-slate-600 mb-8 text-center max-w-md">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <button onClick={() => navigator('/products')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2">
              Continue Shopping
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-slate-200 group"
                >
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6">
                    <div className="relative flex-shrink-0 w-full sm:w-45 h-48 sm:h-32 bg-slate-100 rounded-xl overflow-hidden">
                      {console.log(item)}
                      <img
                        src={`http://localhost:8000${item.images[0].url}`}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-1 line-clamp-1">
                            {item.name}
                          </h3>
                          <p className="text-sm text-slate-600 line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-slate-400 hover:text-red-600 transition-colors duration-200 p-2 hover:bg-red-50 rounded-lg flex-shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mt-4">
                        <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-1 w-fit border border-slate-200">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white transition-colors duration-200 text-slate-700 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-lg font-semibold text-slate-900 min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white transition-colors duration-200 text-slate-700 hover:text-blue-600"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-baseline gap-3">
                          {item.quantity > 1 && (
                            <span className="text-sm text-slate-500">
                              ${item.price.toFixed(2)} each
                            </span>
                          )}
                          <span className="text-2xl font-bold text-slate-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 sticky top-8 border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Package className="w-6 h-6 text-blue-600" />
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-slate-200">
                  <div className="flex justify-between text-slate-700">
                    <span className="text-base">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span className="text-base">Tax (10%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span className="text-base">Shipping</span>
                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-8">
                  <span className="text-xl font-bold text-slate-900">Total</span>
                  <span className="text-3xl font-bold text-blue-600">${total.toFixed(2)}</span>
                </div>

                <button onClick={() => handleSubmitOrder()} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 flex items-center justify-center gap-3">
                  <CreditCard className="w-5 h-5" />
                  Proceed to Checkout
                </button>

                <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 py-3 rounded-xl font-medium transition-all duration-200">
                  Continue Shopping
                </button>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 mb-1">Free returns within 30 days</p>
                      <p className="text-xs leading-relaxed">Shop with confidence. Return any item within 30 days for a full refund.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>)
}
