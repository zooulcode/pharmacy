import React from 'react';
import { useAuth } from '../hooks/useAuth'; // استيراد hook المصادقة
import StatCard from '../components/ui/StatCard';
// import StatsChart from '../components/charts/StatsChart';
// import OrdersTable from '../components/tables/OrdersTable';
import { 
  FiUsers, 
  FiPackage, 
  FiShoppingCart, 
  FiDollarSign,
  FiTrendingUp,
  FiAlertCircle,
  FiStar,
  FiClock,
  FiCheck
} from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth(); // جلب بيانات المستخدم الحالي
  const userRole = user?.role;

  // بيانات الإحصائيات حسب الدور
  const getStatsData = () => {
    switch (userRole) {
      case 'admin':
        return [
          { title: 'إجمالي المستخدمين', value: '1,247', icon: FiUsers, change: '+12%', trend: 'up' },
          { title: 'إجمالي الصيدليات', value: '245', icon: FiUsers, change: '+8%', trend: 'up' },
          { title: 'الصيدليات المعلقة', value: '18', icon: FiAlertCircle, change: '+3', trend: 'neutral' },
          { title: 'إجمالي المنتجات', value: '5,248', icon: FiPackage, change: '+15%', trend: 'up' },
          { title: 'إجمالي الطلبات', value: '1,892', icon: FiShoppingCart, change: '+22%', trend: 'up' },
          { title: 'الإيرادات الإجمالية', value: '٦٨,٥٠٠ ج.س', icon: FiDollarSign, change: '+18%', trend: 'up' },
        ];

      case 'pharmacy':
        return [
          { title: 'الطلبات اليوم', value: '24', icon: FiShoppingCart, change: '+5%', trend: 'up' },
          { title: 'الطلبات المعلقة', value: '8', icon: FiClock, change: '-2', trend: 'down' },
          { title: 'الطلبات المكتملة', value: '156', icon: FiCheck, change: '+12%', trend: 'up' },
          { title: 'إجمالي المنتجات', value: '342', icon: FiPackage, change: '+7', trend: 'up' },
          { title: 'منتجات قليلة المخزون', value: '12', icon: FiAlertCircle, change: '+2', trend: 'neutral' },
          { title: 'تقييم الصيدلية', value: '4.8/5', icon: FiStar, change: '+0.2', trend: 'up' },
        ];

      case 'customer':
        return [
          { title: 'طلباتي الإجمالية', value: '23', icon: FiShoppingCart, change: '+3', trend: 'up' },
          { title: 'الطلبات الحالية', value: '2', icon: FiClock, change: '0', trend: 'neutral' },
          { title: 'الطلبات المكتملة', value: '21', icon: FiCheck, change: '+1', trend: 'up' },
          { title: 'إجمالي المشتريات', value: '٢,٨٥٠ ج.س', icon: FiDollarSign, change: '+250 ج.س', trend: 'up' },
          { title: 'العناصر المحفوظة', value: '8', icon: FiPackage, change: '+2', trend: 'up' },
          { title: 'نقاط الولاء', value: '145', icon: FiStar, change: '+25', trend: 'up' },
        ];

      default:
        return [];
    }
  };

  // محتوى مختلف حسب الدور
  const getDashboardTitle = () => {
    switch (userRole) {
      case 'admin':
        return {
          title: 'لوحة تحكم الإدارة',
          subtitle: 'نظرة شاملة على المنصة والإحصائيات العامة'
        };
      case 'pharmacy':
        return {
          title: `مرحباً ${user?.first_name}`,
          subtitle: 'إدارة صيدليتك ومتابعة الطلبات والمبيعات'
        };
      case 'customer':
        return {
          title: `مرحباً ${user?.first_name}`,
          subtitle: 'متابعة طلباتك ومشترياتك'
        };
      default:
        return {
          title: 'لوحة التحكم',
          subtitle: 'نظرة عامة'
        };
    }
  };

  const statsData = getStatsData();
  const { title, subtitle } = getDashboardTitle();

  // محتوى إضافي حسب الدور
  const renderAdditionalContent = () => {
    switch (userRole) {
      case 'admin':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">الصيدليات المعلقة للمراجعة</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <span className="text-sm font-medium">صيدلية النور الطبية</span>
                  <span className="text-xs text-yellow-600">بانتظار الموافقة</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <span className="text-sm font-medium">صيدلية الأمل</span>
                  <span className="text-xs text-yellow-600">بانتظار المراجعة</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">آخر الأنشطة</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FiUsers className="text-blue-500" />
                  <span className="text-sm">تم تسجيل 3 صيدليات جديدة</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FiShoppingCart className="text-green-500" />
                  <span className="text-sm">45 طلب جديد اليوم</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'pharmacy':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">آخر الطلبات</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium">#12345 - أحمد محمد</span>
                  <span className="text-xs text-blue-600">قيد التحضير</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium">#12344 - فاطمة علي</span>
                  <span className="text-xs text-green-600">جاهز للتسليم</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">منتجات قليلة المخزون</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-sm font-medium">بانادول اكسترا</span>
                  <span className="text-xs text-red-600">5 قطع متبقية</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <span className="text-sm font-medium">فيتامين د</span>
                  <span className="text-xs text-yellow-600">8 قطع متبقية</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'customer':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">طلباتي الأخيرة</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium">طلب #12345</span>
                  <span className="text-xs text-blue-600">قيد التوصيل</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium">طلب #12344</span>
                  <span className="text-xs text-green-600">تم التسليم</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">المفضلة</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">بانادول اكسترا</span>
                  <span className="text-xs text-gray-600">25 ج.س</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">فيتامين د3</span>
                  <span className="text-xs text-gray-600">28 ج.س</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* العنوان */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-gray-600">{subtitle}</p>
      </div>
      
      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
      
      {/* الرسوم البيانية */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {userRole === 'admin' ? 'إجمالي المبيعات' : userRole === 'pharmacy' ? 'مبيعات آخر 7 أيام' : 'مشترياتي الشهرية'}
          </h3>
          {/* <StatsChart /> */}
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <span className="text-gray-500">الرسم البياني سيتم إضافته هنا</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {userRole === 'admin' ? 'التوزيع الجغرافي' : userRole === 'pharmacy' ? 'أفضل المنتجات' : 'الفئات المفضلة'}
          </h3>
          {/* <OrdersTable compact={true} /> */}
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <span className="text-gray-500">المحتوى سيتم إضافته هنا</span>
          </div>
        </div>
      </div>
      
      {/* المحتوى الإضافي حسب الدور */}
      {renderAdditionalContent()}
    </div>
  );
};

export default Dashboard;