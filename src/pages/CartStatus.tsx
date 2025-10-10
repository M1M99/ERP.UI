import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Clock, DollarSign, Package, User, Calendar, Loader2, TrendingUp, AlertCircle, Import, DownloadIcon } from 'lucide-react';
import { exportToExcel } from './../helpers/OrderToExcel'
interface Order {
  id: number;
  total: number;
  status: string;
  created_at?: string;
  user_id?: string;
}

function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:8000/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setOrders(data);
        console.log(data)
      } catch (err) {
        console.error(err);
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const updateOrderStatus = async (id: number, status: string) => {
    try {
      setUpdatingOrderId(id);
      const statusUpper = status.toUpperCase();
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:8000/api/orders/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: statusUpper })
      });
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: statusUpper } : o));
    } catch (err) {
      console.error(err);
      setError('Failed to update order status');
      setTimeout(() => setError(''), 3000);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const approvedOrders = orders.filter(o => o.status === "APPROVED");
  const rejectedOrders = orders.filter(o => o.status === "REJECTED");
  const newOrders = orders.filter(o => !["APPROVED", "REJECTED"].includes(o.status));

  const stats = [
    { label: 'Pending Orders', value: newOrders.length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
    { label: 'Approved', value: approvedOrders.length, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
    { label: 'Rejected', value: rejectedOrders.length, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
    { label: 'Total Revenue', value: `$${approvedOrders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}`, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
          <p className="text-slate-600 font-medium">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
              <Package className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Order Management</h1>
              <p className="text-slate-300 text-sm mt-1">Review and manage customer orders</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 animate-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-800 font-medium">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className={`bg-white rounded-xl shadow-sm border ${stat.border} p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-1">{stat.label}</p>
                  <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-amber-600" />
              <h2 className="text-2xl font-bold text-slate-800">Pending Orders</h2>
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">{newOrders.length}</span>
            </div>
            {newOrders.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">No pending orders</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {newOrders.map(order => (
                  <div key={order.id} className="bg-white rounded-xl shadow-sm border-2 border-amber-200 overflow-hidden hover:shadow-md transition-all">
                    <div className="bg-gradient-to-r from-amber-50 to-amber-100 px-6 py-4 border-b border-amber-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                            #{order.id}
                          </div>
                          <span className="bg-amber-200 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                            {order.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-600">
                          <DollarSign className="w-5 h-5" />
                          <span className="text-xl font-bold text-slate-800">{order.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {order.user_id && (
                          <div className="flex items-center gap-2 text-sm">
                            <User className="w-4 h-4 text-slate-400" />
                            <span className="text-slate-600">User: {order.user_id}</span>
                          </div>
                        )}
                        {order.created_at && (
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <span className="text-slate-600">{new Date(order.created_at).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => updateOrderStatus(order.id, 'APPROVED')}
                          disabled={updatingOrderId === order.id}
                          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-4 py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-md shadow-green-600/30 flex items-center justify-center gap-2"
                        >
                          {updatingOrderId === order.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4" />
                          )}
                          Approve
                        </button>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'REJECTED')}
                          disabled={updatingOrderId === order.id}
                          className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-4 py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-md shadow-red-600/30 flex items-center justify-center gap-2"
                        >
                          {updatingOrderId === order.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-800">Approved Orders</h2>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">{approvedOrders.length}</span>
            </div>
            {approvedOrders.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">No approved orders</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {approvedOrders.map(order => (
                  <div key={order.id} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-sm border-2 border-green-200 p-6 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                        #{order.id}
                      </div>
                      <div className="bg-green-100 p-2 rounded-lg">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      </div>
                    </div>
                    <div className="flex items-baseline gap-1 mb-2">
                      <DollarSign className="w-5 h-5 text-green-600" />
                      <span className="text-2xl font-bold text-green-700">{order.total.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-green-600 font-semibold uppercase tracking-wide">{order.status}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <XCircle className="w-6 h-6 text-red-600" />
              <h2 className="text-2xl font-bold text-slate-800">Rejected Orders</h2>
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">{rejectedOrders.length}</span>
            </div>
            {rejectedOrders.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                <XCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">No rejected orders</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rejectedOrders.map(order => (
                  <div key={order.id} className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl shadow-sm border-2 border-red-200 p-6 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                        #{order.id}
                      </div>
                      <div className="bg-red-100 p-2 rounded-lg">
                        <XCircle className="w-5 h-5 text-red-600" />
                      </div>
                    </div>
                    <div className="flex items-baseline gap-1 mb-2">
                      <DollarSign className="w-5 h-5 text-red-600" />
                      <span className="text-2xl font-bold text-red-700">{order.total.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-red-600 font-semibold uppercase tracking-wide">{order.status}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
        <button onClick={() => exportToExcel(orders)}><DownloadIcon className='h-10 w-10 mt-6 bg-cyan-200 rounded-md p-1 cursor-pointer' /></button>
      </div>
    </div>)
}


export default AdminOrders