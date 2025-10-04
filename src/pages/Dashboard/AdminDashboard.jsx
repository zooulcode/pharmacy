import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import StatCard from '../../components/ui/StatCard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import {
  FiUsers,
  FiPackage,
  FiShoppingCart,
  FiDollarSign,
  FiMapPin,
  FiAlertCircle,
  FiPlus,
  FiTrendingUp,
  FiUser,
  FiHome
} from 'react-icons/fi';
import { adminAPI, pharmaciesAPI, usersAPI } from '../../utils/api';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState({});
  const [pendingPharmacies, setPendingPharmacies] = useState([]);
  const [userStats, setUserStats] = useState({});

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // جلب البيانات بناءً على دور المستخدم
        if (user?.role === 'admin') {
          // إذا كان أدمن، جلب جميع البيانات
          const [statsResponse, pendingResponse, usersResponse] = await Promise.all([
            adminAPI.getDashboardStats(),
            pharmaciesAPI.getPending(),
            // usersAPI.getUsers({ limit: 5, sort: 'newest' })
          ]);

          setDashboardData(statsResponse?.data || {});
          setPendingPharmacies(pendingResponse?.data || []);
          setUserStats(usersResponse?.data || {});
        } else if (user?.role === 'pharmacy') {
          // إذا كان صيدلية، جلب بيانات الصيدلية الخاصة به
          const [pharmacyResponse, ordersResponse, productsResponse] = await Promise.all([
            pharmaciesAPI.getMyPharmacy(),
            ordersAPI.getPharmacyOrders({ limit: 10, status: 'pending' }),
            productsAPI.getByPharmacy(user.pharmacyId) // افترضنا وجود pharmacyId في user
          ]);

          setDashboardData({
            totalOrders: ordersResponse.data.total,
            pendingOrders: ordersResponse.data.pending,
            totalProducts: productsResponse.data.total,
            pharmacy: pharmacyResponse.data
          });
        } else {
          // إذا كان مستخدم عادي، جلب بياناته الشخصية
          const [profileResponse, ordersResponse] = await Promise.all([
            usersAPI.getProfile(),
            ordersAPI.getMyOrders({ limit: 5 })
          ]);

          setDashboardData({
            userProfile: profileResponse?.data,
            recentOrders: ordersResponse?.data
          });
        }

      } catch (err) {
        setError(err.response?.data?.message || 'حدث خطأ في تحميل البيانات');
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  // تحديد الإحصائيات بناءً على دور المستخدم
  const getStatsData = () => {
    if (loading) return Array(6).fill({ loading: true });

    return [
      {
        title: 'إجمالي المستخدمين',
        value: dashboardData.totalUsers?.toLocaleString() || '0',
        icon: FiUsers,
        change: dashboardData.usersGrowth || '+0%',
        trend: 'up',
        description: `منهم ${dashboardData.newUsersToday || 0} جديد اليوم`
      },
      {
        title: 'إجمالي الصيدليات',
        value: dashboardData.totalPharmacies?.toLocaleString() || '0',
        icon: FiMapPin,
        change: dashboardData.pharmaciesGrowth || '+0%',
        trend: 'up',
        description: `${dashboardData.activePharmacies || 0} نشطة`
      },
      {
        title: 'الصيدليات المعلقة',
        value: dashboardData.pendingPharmacies?.toLocaleString() || '0',
        icon: FiAlertCircle,
        change: dashboardData.pendingChange || '+0',
        trend: 'neutral',
        description: 'تتطلب المراجعة'
      },
      {
        title: 'إجمالي المنتجات',
        value: dashboardData.totalProducts?.toLocaleString() || '0',
        icon: FiPackage,
        change: dashboardData.productsGrowth || '+0%',
        trend: 'up',
        description: `متوسط ${dashboardData.avgProductsPerPharmacy || 0} لكل صيدلية`
      },
      {
        title: 'إجمالي الطلبات',
        value: dashboardData.totalOrders?.toLocaleString() || '0',
        icon: FiShoppingCart,
        change: dashboardData.ordersGrowth || '+0%',
        trend: 'up',
        description: `${dashboardData.todayOrders || 0} طلب اليوم`
      },
      {
        title: 'الإيرادات الإجمالية',
        value: `$${dashboardData.totalRevenue?.toLocaleString() || '0'}`,
        icon: FiDollarSign,
        change: dashboardData.revenueGrowth || '+0%',
        trend: 'up',
        description: `$${dashboardData.monthlyRevenue || 0} هذا الشهر`
      },
    ];

  };

  // تحديد الإجراءات السريعة بناءً على دور المستخدم
  const getQuickActions = () => {

    return [
      {
        title: 'إدارة المستخدمين',
        description: 'عرض وإدارة جميع المستخدمين',
        icon: FiUsers,
        action: () => navigate('users'),
        color: 'blue'
      },
      {
        title: 'الموافقة على الصيدليات',
        description: 'مراجعة طلبات الصيدليات المعلقة',
        icon: FiAlertCircle,
        action: () => navigate('pharmacies/pending'),
        color: 'yellow'
      },
      {
        title: 'التقارير والإحصائيات',
        description: 'عرض التقارير التفصيلية',
        icon: FiTrendingUp,
        action: () => navigate('/admin/reports'),
        color: 'purple'
      },
      {
        title: 'إدارة المنتجات',
        description: 'مراجعة جميع المنتجات',
        icon: FiPackage,
        action: () => navigate('products'),
        color: 'green'
      }
    ];
  };

  // تحديد عنوان الصفحة بناءً على دور المستخدم
  const getPageTitle = () => {
    return { title: 'لوحة تحكم الإدارة', subtitle: 'نظرة شاملة على المنصة والإحصائيات العامة' };
  };

  const { title, subtitle } = getPageTitle();
  const statsData = getStatsData();
  const quickActions = getQuickActions();

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
        className="my-6"
      />
    );
  }
// console.log(user.first_name);

  return (
    <div className="space-y-6">
      {/* العنوان */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-gray-600">{subtitle}</p>
        <p className="text-sm text-gray-500 mt-1">مرحبا،  {user?.first_name} {user?.last_name}</p>
      </div>

      {/* الإجراءات السريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className={`bg-white rounded-lg shadow p-4 text-right hover:shadow-md transition-shadow border-l-4 border-${action.color}-500`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{action.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{action.description}</p>
              </div>
              <action.icon className={`h-8 w-8 text-${action.color}-500`} />
            </div>
          </button>
        ))}
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* محتوى إضافي حسب نوع المستخدم */}
      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* الصيدليات المعلقة */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">الصيدليات المعلقة للمراجعة</h3>
              <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                {pendingPharmacies.length} صيدلية
              </span>
            </div>
            <div className="space-y-3">
              {loading ? (
                <LoadingSpinner />
              ) : pendingPharmacies.length > 0 ? (
                pendingPharmacies.slice(0, 5).map(pharmacy => (
                  <div key={pharmacy.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <span className="text-sm font-medium block">{pharmacy.name}</span>
                      <span className="text-xs text-gray-500">{pharmacy.city}</span>
                    </div>
                    <button
                      onClick={() => navigate(`/admin/dashboard/pharmacies/${pharmacy.id}/review`)}
                      className="text-xs bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                    >
                      مراجعة
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">لا توجد صيدليات معلقة</p>
              )}
            </div>
          </div>

          {/* آخر المستخدمين */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">آخر المستخدمين المسجلين</h3>
            <div className="space-y-3">
              {userStats.users?.slice(0, 5).map(user => (
                <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <span className="text-sm font-medium block">{user.first_name} {user.last_name}</span>
                    <span className="text-xs text-gray-500">{user.email}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                    user.role === 'pharmacy' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                    {user.role === 'admin' ? 'مدير' : user.role === 'pharmacy' ? 'صيدلية' : 'عميل'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;