import { useContext, useEffect, useState } from 'react'
import './App.css'
import AdminHeader from './components/admin/AdminHeader'
import { Footer } from './components/shared/Footer'
import { context } from './context/AppContext'
import AboutPage from './pages/AboutPage'
import { Route, Routes, Outlet } from 'react-router-dom'
import ContactPage from './pages/ContactPage'
import { Products } from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import { Toast } from './helpers/Toast'
import ProductCard from './components/card/ProductCard'
import Profile from './pages/ProfilePage'
import Login from './components/pages/auth/LoginScreen'
import axios from 'axios'
import NotFoundPage from './pages/NotFound'
import AddProductPage from './pages/formpages/AddProductPage'
import HomePage from './pages/HomePage'
import Register from './components/pages/auth/RegisterScreen'
import SettingsPage from './pages/SettingsPage'
import CartPage from './pages/CartPage'
import PaymentPage from './pages/PaymentPage'
import ProductUpdate from './components/pages/product/UpdateProduct'
import AdminOrders from './pages/CartStatus'
import UserOrders from './components/pages/user/UserOrder'
import AdminContactMessages from './pages/AdminContactMessages'
function Layout({ toast, setToast }) {
  return (
    <div className='layout'>
      <AdminHeader />
      <main>
        <Outlet />
        {/* <HomePage /> */}
      </main>
      <Footer />
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: "", type: "info" })} />
    </div>
  )
}

function App() {
  const { setUser } = useContext(context) || {}
  const [toast, setToast] = useState({ message: "", type: "info" });
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.get('http://localhost:8000/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => {
          setUser && setUser(res.data);
        })
        .catch(() => {
          setUser && setUser(null);
          localStorage.removeItem('token');
        });
    }
  }, [setUser]);


  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "info" }), 3000);
  };
  return (
    <Routes>
      <Route path='*' element={<NotFoundPage />} />
      <Route path='/' element={<Layout toast={toast} setToast={setToast} />}>
        <Route index element={<HomePage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='about' element={<AboutPage />} />
        <Route path='profile' element={<Profile />} />
        <Route path='contact' element={<ContactPage />} />
        <Route path='settings' element={<SettingsPage />} />
        <Route path='payment' element={<PaymentPage />} />
        <Route path="/admin/messages" element={<AdminContactMessages />} />
        <Route path='/dashboard/orders' element={<UserOrders />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/cartadmin' element={<AdminOrders />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:productId/update" element={<ProductUpdate />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/productscard" element={<ProductCard />} />
        <Route path="/products/new" element={<AddProductPage />} />
      </Route>
    </Routes>
  )
}

export default App
