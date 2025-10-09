import { createContext, useEffect, useState } from 'react';

export const context = createContext();
export const AppContext = ({ children }) => {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light')
    const [cart, setCart] = useState([]);
    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) setCart(JSON.parse(storedCart));
    }, []);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingProduct = prevCart.find(p => p.id === product.id);
            let newCart;

            if (existingProduct) {
                newCart = prevCart.map(p =>
                    p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
                );
            } else {
                newCart = [...prevCart, { ...product, quantity: 1 }];
            }

            localStorage.setItem('cart', JSON.stringify(newCart));

            return newCart;
        });
    };



    const removeFromCart = (id) =>
        setCart((prev) => prev.filter((p) => p.id !== id));

    const clearCart = () => { setCart([]); localStorage.removeItem('cart') };
    return (
        <context.Provider value={{ user, setUser, theme, setTheme, cart, setCart, addToCart, clearCart }}>
            {children}
        </context.Provider>
    );
};