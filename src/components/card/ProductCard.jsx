import axios from 'axios'
import ButtonDelete from '../../helpers/DeleteButton'
import { token } from '../../helpers/GetToken'
import { useNavigate } from 'react-router-dom'
import RatingForm from '../shared/RatingForm'
import { useContext } from 'react'
import { context } from '../../context/AppContext'
import ProductUpdate from '../pages/product/UpdateProduct'
import UpdateButton from '../../helpers/UpdateButton'
export default function ProductCard({ product }) {
    const { theme } = useContext(context)
    const navigator = useNavigate()
    const handleDelete = async (productId) => {
        await axios.delete(
            `http://localhost:8000/api/products/${productId}`,
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                }
            }
        )
        navigator('/');
    }
    const { user, addToCart, cart } = useContext(context)
    const isUser = user?.role === 'user';
    const backendUrl = 'http://localhost:8000';
    const getImageUrl = (path) => `${backendUrl}${path}`;
    return (
        <div className={`w-full max-w-sm rounded-lg shadow-sm ${theme == 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`} >
            {product.images?.[0]?.url && (
                <img
                    className="p-8 rounded-t-lg"
                    src={getImageUrl(product.images[0].url)}
                    alt={product.name}
                />
            )}
            <div className="px-5 pb-5">
                {console.log(user)}
                <a href="#">
                    <h5 className={`text-xl font-semibold tracking-tight ${theme == 'dark' ? 'text-white' : 'text-gray-900'} `}>{product.name}</h5>
                </a>
                <div className="flex items-center mt-2.5 mb-5">
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <svg
                                key={index}
                                className={`w-4 h-4 ${index < Math.round(product.average_rating || 0)
                                    ? "text-yellow-300"
                                    : "text-gray-200 dark:text-gray-600"
                                    }`}
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 22 20"
                            >
                                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                            </svg>
                        ))}
                    </div>

                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-sm ${theme == 'dark' ? 'text-blue-800 bg-blue-200' : 'bg-blue-100 text-blue-800 '} ms-3`}>
                        {product.average_rating?.toFixed(1) ?? "0.0"}
                    </span>                </div>
                <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">${product.price}</span>
                    <div style={{ marginRight: '' }} className='flex flex-row items-center gap-2'>
                        {user?.role === 'admin' && <ButtonDelete onClick={() => { handleDelete(product.id); navigator('/') }} />}
                        {user?.role === 'admin' && <UpdateButton onClick={() => navigator(`/ product / ${product.id} /update`)} />}
                    </div >
                    {user?.role === 'user' && <button
                        onClick={() => { console.log('cart now: ', cart); addToCart(product) }} className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add to cart</button>}
                </div >
                {isUser &&
                    <RatingForm productId={product.id} onRated={() => window.location.reload()} />
                }
            </div >
        </div >

    )
}
