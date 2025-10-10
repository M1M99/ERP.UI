import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import Loader from "../helpers/Spinner";
import ProductCard from "../components/card/ProductCard";
import { context } from "../context/AppContext";

function ProductDetail() {
    const {theme } =useContext(context)
    const { id } = useParams();
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch(`http://localhost:8000/api/products/${id}`).
            then(res => { if (!res.ok) throw new Error('Product Not Found'); return res.json() }).
            then(data => { setProduct(data), setLoading(false) }).catch(err => { setError(err.message); setLoading(false) })
    }, [id]);

    if (loading) return <Loader />;
    if (error) return <p>{error}</p>;
    if (!product) return null;
    return (
        <div style={{ padding: '15px 35px' }} className={`${theme == 'dark' ? 'bg-gradient-to-br from-gray-800 to-gray-950':'bg-white'}`}>
            <ProductCard product={product} />
        </div>
    )
}

export default ProductDetail
