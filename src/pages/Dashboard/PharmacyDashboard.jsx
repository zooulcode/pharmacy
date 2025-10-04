import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import StatCard from '../../components/ui/StatCard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { 
  FiPackage, 
  FiShoppingCart, 
  FiDollarSign,
  FiAlertCircle,
  FiStar,
  FiClock,
  FiCheck
} from 'react-icons/fi';
import { ordersAPI, productsAPI, pharmaciesAPI } from '../../utils/api';
import { useNavigate } from 'react-router-dom';

const PharmacyDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [statsResponse, ordersResponse, lowStockResponse, pharmacyResponse] = await Promise.all([
          ordersAPI.getStats(),
          ordersAPI.getPharmacyOrders({ limit: 5, status: 'pending' }),
          productsAPI.getLowStock(),
          pharmaciesAPI.getMyPharmacy()
        ]);

        setDashboardData(statsResponse.data);
        setRecentOrders(ordersResponse.data?.orders || []);
        setLowStockProducts(lowStockResponse.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'حدث خطأ في تحميل البيانات');
        console.error('Error fetching pharmacy dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statsData = loading ? Array(6).fill({ loading: true }) : [
    { 
      title: 'الطلبات اليوم', 
      value: dashboardData.todayOrders?.toLocaleString() || '0', 
      icon: FiShoppingCart, 
      change: dashboardData.dailyGrowth || '+0%', 
      trend: 'up' 
    },
    { 
      title: 'الطلبات المعلقة', 
      value: dashboardData.pendingOrders?.toLocaleString() || '0', 
      icon: FiClock, 
      change: dashboardData.pendingChange || '0', 
      trend: dashboardData.pendingChange?.includes('-') ? 'down' : 'up' 
    },
    { 
      title: 'الطلبات المكتملة', 
      value: dashboardData.completedOrders?.toLocaleString() || '0', 
      icon: FiCheck, 
      change: dashboardData.completedGrowth || '+0%', 
      trend: 'up' 
    },
    { 
      title: 'إجمالي المنتجات', 
      value: dashboardData.totalProducts?.toLocaleString() || '0', 
      icon: FiPackage, 
      change: dashboardData.productsChange || '+0', 
      trend: 'up' 
    },
    { 
      title: 'منتجات قليلة المخزون', 
      value: lowStockProducts.length.toString() || '0', 
      icon: FiAlertCircle, 
      change: '+0', 
      trend: 'neutral' 
    },
    { 
      title: 'تقييم الصيدلية', 
      value: `${dashboardData.averageRating || '0'}/5`, 
      icon: FiStar, 
      change: dashboardData.ratingChange || '+0.0', 
      trend: 'up' 
    },
  ];

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={() => window.location.reload()} 
        className="my-6"
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* العنوان */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">مرحباً {user?.first_name || 'مالك الصيدلية'}</h1>
        <p className="text-gray-600">إدارة صيدليتك ومتابعة الطلبات والمبيعات</p>
      </div>
      
      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* المحتوى الإضافي */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* آخر الطلبات */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">آخر الطلبات</h3>
            <button 
              onClick={() => navigate('/orders')}
              className="text-blue-600 text-sm hover:text-blue-800"
            >
              عرض الكل
            </button>
          </div>
          <div className="space-y-3">
            {loading ? (
              <LoadingSpinner />
            ) : recentOrders.length > 0 ? (
              recentOrders.map(order => (
                <div key={order.id} className={`flex items-center justify-between p-3 rounded-lg ${
                  order.status === 'pending' ? 'bg-blue-50' : 
                  order.status === 'completed' ? 'bg-green-50' : 'bg-gray-50'
                }`}>
                  <div>
                    <span className="text-sm font-medium block">#{order.id} - {order.customer_name}</span>
                    <span className="text-xs text-gray-500">{order.total} ج.س</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    order.status === 'pending' ? 'text-blue-600' : 
                    order.status === 'completed' ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {order.status === 'pending' ? 'قيد التحضير' : 
                     order.status === 'completed' ? 'جاهز للتسليم' : order.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">لا توجد طلبات حالية</p>
            )}
          </div>
        </div>
        
        {/* منتجات قليلة المخزون */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">منتجات قليلة المخزون</h3>
            <button 
              onClick={() => navigate('/products')}
              className="text-blue-600 text-sm hover:text-blue-800"
            >
              عرض الكل
            </button>
          </div>
          <div className="space-y-3">
            {loading ? (
              <LoadingSpinner />
            ) : lowStockProducts.length > 0 ? (
              lowStockProducts.slice(0, 5).map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-sm font-medium">{product.name}</span>
                  <span className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded">
                    {product.stock} قطع متبقية
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">لا توجد منتجات قليلة المخزون</p>
            )}
          </div>
        </div>
      </div>

      {/* الرسوم البيانية */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">مبيعات آخر 7 أيام</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <span className="text-gray-500">الرسم البياني سيتم إضافته هنا</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">أفضل المنتجات</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <span className="text-gray-500">قائمة أفضل المنتجات سيتم إضافتها هنا</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacyDashboard;