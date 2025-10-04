import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import StatCard from '../../components/ui/StatCard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { 
  FiShoppingCart, 
  FiDollarSign,
  FiStar,
  FiClock,
  FiCheck,
  FiHeart
} from 'react-icons/fi';
import { ordersAPI, usersAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [ordersResponse, profileResponse] = await Promise.all([
          ordersAPI.getMyOrders({ limit: 5 }),
          usersAPI.getProfile()
        ]);

        setRecentOrders(ordersResponse.data?.orders || []);
        setDashboardData(profileResponse.data);
      } catch (err) {
        setError(err.response?.data?.message || 'حدث خطأ في تحميل البيانات');
        console.error('Error fetching customer dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statsData = loading ? Array(6).fill({ loading: true }) : [
    { 
      title: 'طلباتي الإجمالية', 
      value: dashboardData.totalOrders?.toLocaleString() || '0', 
      icon: FiShoppingCart, 
      change: dashboardData.ordersChange || '+0', 
      trend: 'up' 
    },
    { 
      title: 'الطلبات الحالية', 
      value: dashboardData.currentOrders?.toLocaleString() || '0', 
      icon: FiClock, 
      change: '0', 
      trend: 'neutral' 
    },
    { 
      title: 'الطلبات المكتملة', 
      value: dashboardData.completedOrders?.toLocaleString() || '0', 
      icon: FiCheck, 
      change: dashboardData.completedChange || '+0', 
      trend: 'up' 
    },
    { 
      title: 'إجمالي المشتريات', 
      value: `$${dashboardData.totalSpent?.toLocaleString() || '0'}`, 
      icon: FiDollarSign, 
      change: dashboardData.spendingChange || '+0', 
      trend: 'up' 
    },
    { 
      title: 'العناصر المحفوظة', 
      value: dashboardData.savedItems?.toLocaleString() || '0', 
      icon: FiHeart, 
      change: dashboardData.savedChange || '+0', 
      trend: 'up' 
    },
    { 
      title: 'نقاط الولاء', 
      value: dashboardData.loyaltyPoints?.toLocaleString() || '0', 
      icon: FiStar, 
      change: dashboardData.pointsChange || '+0', 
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
        <h1 className="text-2xl font-bold text-gray-900">مرحباً {user?.first_name || 'العزيز'}</h1>
        <p className="text-gray-600">متابعة طلباتك ومشترياتك</p>
      </div>
      
      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* المحتوى الإضافي */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* طلباتي الأخيرة */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">طلباتي الأخيرة</h3>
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
                  order.status === 'delivered' ? 'bg-green-50' : 'bg-blue-50'
                }`}>
                  <div>
                    <span className="text-sm font-medium block">طلب #{order.id}</span>
                    <span className="text-xs text-gray-500">{order.total} ج.س</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    order.status === 'delivered' ? 'text-green-600' : 'text-blue-600'
                  }`}>
                    {order.status === 'delivered' ? 'تم التسليم' : 'قيد التوصيل'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">لا توجد طلبات سابقة</p>
            )}
          </div>
        </div>
        
        {/* المفضلة */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">المفضلة</h3>
            <button 
              onClick={() => navigate('/favorites')}
              className="text-blue-600 text-sm hover:text-blue-800"
            >
              عرض الكل
            </button>
          </div>
          <div className="space-y-3">
            {loading ? (
              <LoadingSpinner />
            ) : dashboardData.favorites?.length > 0 ? (
              dashboardData.favorites.slice(0, 5).map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">{product.name}</span>
                  <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    {product.price} ج.س
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">لا توجد عناصر في المفضلة</p>
            )}
          </div>
        </div>
      </div>

      {/* الرسوم البيانية */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">مشترياتي الشهرية</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <span className="text-gray-500">الرسم البياني سيتم إضافته هنا</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">الفئات المفضلة</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <span className="text-gray-500">الفئات المفضلة سيتم إضافتها هنا</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;