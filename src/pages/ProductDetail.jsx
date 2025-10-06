import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import Loader from "../helpers/Spinner";
import ProductCard from "../components/card/ProductCard";

function ProductDetail() {
    // const { slug } = useParams();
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
        <div style={{ margin: '10px 30px' }}>
            <ProductCard product={product} />
        </div>
    )
}

export default ProductDetail
