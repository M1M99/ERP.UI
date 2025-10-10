import { useContext, useEffect, useState } from 'react';
import {
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Package,
  CheckCircle,
  XCircle,
  Plus,
  Moon,
  Sun,
} from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { context } from '../context/AppContext';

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
  const { theme, setTheme } = useContext(context);
  const [search, setSearch] = useState('');
  const [isActive, setIsActive] = useState<boolean | null>(null);
  const [orderByPrice, setOrderByPrice] = useState<'asc' | 'desc' | ''>('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const dark = theme === 'dark';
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
      .then((res) => res.json())
      .then((data) => {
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

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      search.trim() === '' ||
      (p.name && p.name.toLowerCase().includes(search.toLowerCase())) ||
      (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));

    const matchesActive = isActive === null || p.is_active === isActive;

    return matchesSearch && matchesActive;
  });

  const backendUrl = 'http://localhost:8000';
  const getImageUrl = (path: string) => `${backendUrl}${path}`;

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${dark
        ? 'from-blue-950 via-slate-900 to-slate-950'
        : 'from-slate-50 via-white to-slate-100'
        } transition-colors duration-300`}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 ${dark ? 'bg-blue-900/30' : 'bg-blue-100'} rounded-xl`}>
                <Package className={`w-8 h-8 ${dark ? 'text-blue-400' : 'text-blue-600'}`} />
              </div>
              <div className="flex flex-1 flex-row justify-between items-center">
                <h1 className={`text-4xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                  Product Catalog
                </h1>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTheme(dark ? 'light' : 'dark')}
                    className={`p-2.5 rounded-xl ${dark
                      ? 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                      } border transition-all duration-200 shadow-sm hover:shadow-md`}
                    aria-label="Toggle theme"
                  >
                    {dark ? (
                      <Sun className="w-5 h-5 text-slate-300" />
                    ) : (
                      <Moon className="w-5 h-5 text-slate-700" />
                    )}
                  </button>
                  <button
                    onClick={() => navigate('/products/new')}
                    className={`p-2.5 rounded-xl ${dark
                      ? 'bg-blue-500 hover:bg-blue-600'
                      : 'bg-blue-600 hover:bg-blue-700'
                      } transition-all duration-200 shadow-sm hover:shadow-md`}
                    aria-label="Add product"
                  >
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
            <p className={`${dark ? 'text-slate-400' : 'text-slate-600'} text-lg`}>
              Browse and filter our complete product inventory
            </p>
          </div>

          <div
            className={`${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              } rounded-2xl shadow-xl border p-6 mb-8 transition-colors duration-300`}
          >
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label
                  className={`block text-sm font-semibold ${dark ? 'text-slate-300' : 'text-slate-700'
                    } mb-2`}
                >
                  Search Products
                </label>
                <div className="relative">
                  <Search
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${dark ? 'text-slate-500' : 'text-slate-400'
                      }`}
                  />
                  <input
                    type="text"
                    placeholder="Search by name or SKU..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3.5 ${dark
                      ? 'text-white bg-slate-900 border-slate-600 focus:ring-blue-400'
                      : 'text-slate-900 bg-white border border-slate-300 focus:ring-blue-500'
                      } rounded-xl focus:ring-2 focus:border-transparent outline-none transition shadow-sm`}
                  />
                </div>
              </div>

              <div>
                <label
                  className={`block text-sm font-semibold ${dark ? 'text-slate-300' : 'text-slate-700'
                    } mb-2`}
                >
                  Sort by Price
                </label>
                <div className="relative">
                  {orderByPrice === 'asc' && (
                    <TrendingUp
                      className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${dark ? 'text-green-400' : 'text-green-600'
                        }`}
                    />
                  )}
                  {orderByPrice === 'desc' && (
                    <TrendingDown
                      className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${dark ? 'text-red-400' : 'text-red-600'
                        }`}
                    />
                  )}
                  {!orderByPrice && (
                    <Filter
                      className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${dark ? 'text-slate-500' : 'text-slate-400'
                        }`}
                    />
                  )}
                  <select
                    value={orderByPrice}
                    onChange={(e) => setOrderByPrice(e.target.value as 'asc' | 'desc' | '')}
                    className={`w-full pl-12 pr-4 py-3.5 ${dark
                      ? 'focus:ring-blue-400 text-white bg-slate-900 border-slate-600'
                      : 'text-slate-900 bg-white border-slate-300 focus:ring-blue-500'
                      } border rounded-xl focus:ring-2 focus:border-transparent outline-none transition appearance-none cursor-pointer shadow-sm`}
                  >
                    <option value="">Default Order</option>
                    <option value="asc">Low to High</option>
                    <option value="desc">High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={`mt-6 pt-6 border-t ${dark ? 'border-slate-700' : 'border-slate-200'}`}>
              <label className="inline-flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isActive === true}
                  onChange={() =>
                    setIsActive((prev) =>
                      prev === null ? true : prev === true ? false : null
                    )
                  }
                  className={`w-5 h-5 ${dark ? 'text-blue-500 bg-slate-900 border-slate-600' : 'text-blue-600 bg-slate-100 border-slate-300'
                    } rounded focus:ring-2 ${dark ? 'focus:ring-blue-400' : 'focus:ring-blue-500'
                    } cursor-pointer transition`}
                />
                <span
                  className={`ml-3 text-sm font-medium ${dark
                    ? 'text-slate-300 group-hover:text-slate-100'
                    : 'text-slate-700 group-hover:text-slate-900'
                    } transition`}
                >
                  {isActive === null
                    ? 'Show all products'
                    : isActive
                      ? 'Showing only active products'
                      : 'Showing only inactive products'}
                </span>
              </label>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="relative">
                <div
                  className={`animate-spin rounded-full h-16 w-16 border-4 ${dark ? 'border-slate-700 border-t-blue-400' : 'border-slate-200 border-t-blue-600'
                    }`}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Package className={`w-6 h-6 ${dark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div
              className={`rounded-2xl shadow-lg border p-16 text-center transition-colors duration-300 ${dark
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-slate-200'
                }`}
            >
              <div className={`inline-flex p-4 rounded-full mb-4 ${dark ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <Package className={`w-16 h-16 ${dark ? 'text-slate-500' : 'text-slate-300'}`} />
              </div>
              <h3 className={`text-2xl font-semibold mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>
                No Products Found
              </h3>
              <p className={`${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <Link to={`/products/${product.id}`}>
                  <div
                    key={product.id}
                    className={`group rounded-2xl shadow-lg border overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer ${dark
                      ? 'bg-slate-800 border-slate-700'
                      : 'bg-white border-slate-200'
                      }`}
                  >
                    <div
                      className={`aspect-video bg-gradient-to-br flex items-center justify-center relative overflow-hidden ${dark
                        ? 'from-slate-700 to-slate-800'
                        : 'from-slate-100 to-slate-200'
                        }`}
                    >
                      {product.images && product.images.length > 0 ? (
                        <img
                          src={getImageUrl(product.images[0].url)}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package
                          className={`w-16 h-16 ${dark ? 'text-slate-500' : 'text-slate-400'
                            } group-hover:scale-110 transition-transform duration-300`}
                        />
                      )}
                      <div className="absolute top-3 right-3">
                        {product.is_active ? (
                          <span
                            className={`flex items-center gap-1.5 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm ${dark ? 'bg-green-600' : 'bg-green-500'
                              }`}
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            Active
                          </span>
                        ) : (
                          <span
                            className={`flex items-center gap-1.5 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm ${dark ? 'bg-slate-600' : 'bg-slate-500'
                              }`}
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Inactive
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-3">
                        <h3
                          className={`text-xl font-bold mb-1 line-clamp-1 transition-colors ${dark
                            ? 'text-white group-hover:text-blue-400'
                            : 'text-slate-900 group-hover:text-blue-600'
                            }`}
                        >
                          {product.name}
                        </h3>
                        <p className={`text-sm font-mono ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                          SKU: {product.sku}
                        </p>
                      </div>

                      {product.description && (
                        <p className={`text-sm mb-4 line-clamp-2 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                          {product.description}
                        </p>
                      )}

                      <div
                        className={`flex items-center justify-between pt-4 border-t ${dark ? 'border-slate-700' : 'border-slate-100'
                          }`}
                      >
                        <div>
                          <p className={`text-sm mb-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                            Price
                          </p>
                          <p className={`text-2xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                        <div
                          className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${dark
                            ? 'bg-blue-900/30 text-blue-400 group-hover:bg-blue-900/50'
                            : 'bg-blue-50 text-blue-600 group-hover:bg-blue-100'
                            }`}
                        >
                          View Details →
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loading && filteredProducts.length > 0 && (
            <div className="mt-8 text-center">
              <div
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full shadow-sm border ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                  }`}
              >
                <p className={`${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Showing{' '}
                  <span className={`font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>
                    {filteredProducts.length}
                  </span>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div >
  );
};
