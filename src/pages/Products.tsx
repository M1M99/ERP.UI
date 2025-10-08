import { useEffect, useState } from 'react';
import { Search, Filter, TrendingUp, TrendingDown, Package, CheckCircle, XCircle, Plus } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  is_active: boolean;
  description?: string;
  images?: any[];
}

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [isActive, setIsActive] = useState<boolean | null>(null);
  const [orderByPrice, setOrderByPrice] = useState<'asc' | 'desc' | ''>('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setLoading(true);
    let url = 'http://localhost:8000/api/products';
    const params = [];

    if (search) params.push(`search=${encodeURIComponent(search)}`);
    if (isActive !== null) params.push(`is_active=${isActive}`);
    if (orderByPrice) params.push(`order_by_price=${orderByPrice}`);

    if (params.length > 0) url += `?${params.join('&')}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, isActive, orderByPrice]);
  useEffect(() => {
    const params: any = {};
    if (search) params.search = search;
    if (isActive !== null) params.is_active = String(isActive);
    if (orderByPrice) params.order_by_price = orderByPrice;

    setSearchParams(params);
  }, [search, isActive, orderByPrice]);
  const filteredProducts = products.filter(p => {
    const matchesSearch = search.trim() === "" ||
      (p.name && p.name.toLowerCase().includes(search.toLowerCase())) ||
      (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));

    const matchesActive = isActive === null || p.is_active === isActive;

    return matchesSearch && matchesActive;
  });
  const backendUrl = 'http://localhost:8000';

  const getImageUrl = (path: string) => `${backendUrl}${path}`;
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 ">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Package className="w-8 h-8 text-blue-600" />
              <div className='flex flex-1 flex-row justify-between items-center'>
                <h1 className="text-4xl font-bold text-slate-900">Product Catalog</h1>
                <Plus onClick={() => navigate('/products/new')} className="w-7 h-7 text-gray-700 cursor-pointer" />
              </div>
            </div>
            <p className="text-slate-600 text-lg">Browse and filter our complete product inventory</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 mb-8 transition-all duration-700 ease-out animate-fadeIn">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Search Products
                </label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name or SKU..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Sort by Price
                </label>
                <div className="relative">
                  {orderByPrice === 'asc' && <TrendingUp className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />}
                  {orderByPrice === 'desc' && <TrendingDown className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />}
                  {!orderByPrice && <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />}
                  <select
                    value={orderByPrice}
                    onChange={(e) => setOrderByPrice(e.target.value as 'asc' | 'desc' | '')}
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none bg-white cursor-pointer shadow-sm"
                  >
                    <option value="">Default Order</option>
                    <option value="asc">Low to High</option>
                    <option value="desc">High to Low</option>
                  </select>
                </div>
              </div>
            </div>

         <div className="mt-6 pt-6 border-t border-slate-200">
  <label className="inline-flex items-center cursor-pointer group">
    <input
      type="checkbox"
      checked={isActive === true}
      onChange={() => setIsActive(prev => !prev)}
      className="w-5 h-5 text-blue-600 bg-slate-100 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer transition"
    />
    <span className="ml-3 text-sm font-medium text-slate-700 group-hover:text-slate-900 transition">
      {isActive ? "Showing only active products" : "Showing only inactive products"}
    </span>
  </label>
</div>

          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20 ">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-blue-600"></div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-16 text-center">
              <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">No Products Found</h3>
              <p className="text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map(product => (
                <a
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative overflow-hidden">
                    {product.images && product.images.length > 0 ? (
                      <img src={getImageUrl(product.images[0].url)} alt={product.name} />
                      //  className="w-120 h-90 object-contain"
                    ) : (
                      <Package className="w-16 h-16 text-slate-400 group-hover:scale-110 transition-transform duration-300" />
                    )}
                    <div className="absolute top-3 right-3">
                      {product.is_active ? (
                        <span className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 bg-slate-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                          <XCircle className="w-3.5 h-3.5" />
                          Inactive
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-slate-500 font-mono">SKU: {product.sku}</p>
                    </div>

                    {product.description && (
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div>
                        <p className="text-sm text-slate-500 mb-0.5">Price</p>
                        <p className="text-2xl font-bold text-slate-900">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="bg-blue-50 group-hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                        View Details →
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}

          {!loading && filteredProducts.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-slate-600">
                Showing <span className="font-semibold text-slate-900">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
