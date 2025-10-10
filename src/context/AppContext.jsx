import { createContext, useEffect, useState } from 'react';
import i18n from '../i18n';

export const context = createContext();
export const AppContext = ({ children }) => {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light')
    const [cart, setCart] = useState([]);
    const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
    const [isLoading, setIsLoading] = useState(true);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setLanguage(lng);
        localStorage.setItem("language", lng);
    };
    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) setCart(JSON.parse(storedCart));
    }, []);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme); 
        }
        setIsLoading(false); 
    }, []);

    useEffect(() => {
        if (!isLoading) { 
            localStorage.setItem('theme', theme);
        }
    }, [theme, isLoading]);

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
        <context.Provider value={{ user, setUser, theme, setTheme, cart, setCart, addToCart, clearCart, language, changeLanguage }}>
            {children}
        </context.Provider>
    );
};