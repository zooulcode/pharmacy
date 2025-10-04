// pages/Finance/Finance.jsx
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../utils/api';
import { FiDollarSign, FiCreditCard, FiTrendingUp, FiDownload, FiCalendar } from 'react-icons/fi';

const Finance = () => {
  const [financeData, setFinanceData] = useState({});
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchFinanceData();
  }, [dateRange, activeTab]);

  const fetchFinanceData = async () => {
    try {
      setLoading(true);
      // محاكاة لبيانات مالية
      const mockData = {
        revenue: 125000,
        commissions: 6250,
        deliveryFees: 2500,
        platformEarnings: 3750,
        growthRate: 15,
        transactions: [
          { id: 1, date: '2024-01-15', pharmacy: 'صيدلية النور', amount: 1500, type: 'commission', status: 'completed' },
          { id: 2, date: '2024-01-14', pharmacy: 'صيدلية الشفاء', amount: 1200, type: 'commission', status: 'completed' },
          { id: 3, date: '2024-01-13', pharmacy: 'صيدلية الأمل', amount: 800, type: 'commission', status: 'pending' },
        ],
        monthlyRevenue: [12000, 15000, 18000, 22000, 25000, 28000, 30000, 32000, 35000, 38000, 40000, 42000]
      };
      
      setFinanceData(mockData);
    } catch (error) {
      console.error('Error fetching finance data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportStatement = () => {
    // محاكاة لتصدير كشف الحساب
    alert('تم تصدير كشف الحساب بنجاح');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">الإدارة المالية</h1>
          <p className="text-gray-600">إيرادات المنصة والعمولات والتحليل المالي</p>
        </div>
        <button
          onClick={handleExportStatement}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <FiDownload className="ml-2" />
          تصدير كشف الحساب
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">من تاريخ</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">إلى تاريخ</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg"
            />
          </div>
          
          <div className="flex items-end">
            <button
              onClick={fetchFinanceData}
              className="w-full bg-navy-600 text-white py-2 rounded-lg hover:bg-navy-700"
            >
              تطبيق الفلتر
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b">
          <nav className="flex -mb-px">
            {['overview', 'commissions', 'transactions', 'reports'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-navy-500 text-navy-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab === 'overview' && 'نظرة عامة'}
                {tab === 'commissions' && 'العمولات'}
                {tab === 'transactions' && 'المعاملات'}
                {tab === 'reports' && 'التقارير'}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && <OverviewTab data={financeData} />}
          {activeTab === 'commissions' && <CommissionsTab data={financeData} />}
          {activeTab === 'transactions' && <TransactionsTab data={financeData} />}
          {activeTab === 'reports' && <ReportsTab data={financeData} />}
        </div>
      </div>
    </div>
  );
};

// تبويب النظرة العامة
const OverviewTab = ({ data }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">إجمالي الإيرادات</p>
              <p className="text-2xl font-bold">{data.revenue?.toLocaleString()} ج.س</p>
              <div className="flex items-center mt-2">
                <FiTrendingUp className="ml-1" />
                <span>+{data.growthRate}% عن الشهر الماضي</span>
              </div>
            </div>
            <FiDollarSign size={32} className="text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">عمولات المنصة</p>
              <p className="text-2xl font-bold">{data.commissions?.toLocaleString()} ج.س</p>
              <p className="text-green-200 text-sm">5% من إجمالي المبيعات</p>
            </div>
            <FiCreditCard size={32} className="text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">أرباح المنصة</p>
              <p className="text-2xl font-bold">{data.platformEarnings?.toLocaleString()} ج.س</p>
              <p className="text-purple-200 text-sm">بعد خصم التكاليف</p>
            </div>
            <FiTrendingUp size={32} className="text-purple-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">توزيع الإيرادات</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>عمولات المنصة</span>
              <span className="font-medium">{data.commissions} ج.س</span>
            </div>
            <div className="flex justify-between items-center">
              <span>رسوم التوصيل</span>
              <span className="font-medium">{data.deliveryFees} ج.س</span>
            </div>
            <div className="flex justify-between items-center">
              <span>إجمالي الإيرادات</span>
              <span className="font-medium text-green-600">{data.revenue} ج.س</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">الإيرادات الشهرية</h3>
          <div className="h-48 flex items-center justify-center">
            <div className="text-center">
              <FiCalendar size={48} className="text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">رسم بياني للإيرادات الشهرية</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// تبويب العمولات
const CommissionsTab = ({ data }) => {
  return (
    <div>
      <h3 className="text-lg font-medium mb-4">عمولات الصيدليات</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الصيدلية</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجمالي المبيعات</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">نسبة العمولة</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">قيمة العمولة</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.transactions?.map(transaction => (
              <tr key={transaction.id}>
                <td className="px-6 py-4 text-sm text-gray-900">{transaction.pharmacy}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{(transaction.amount * 20).toLocaleString()} ج.س</td>
                <td className="px-6 py-4 text-sm text-gray-900">5%</td>
                <td className="px-6 py-4 text-sm text-gray-900">{transaction.amount.toLocaleString()} ج.س</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    transaction.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {transaction.status === 'completed' ? 'مسددة' : 'معلقة'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// تبويب المعاملات
const TransactionsTab = ({ data }) => {
  return (
    <div>
      <h3 className="text-lg font-medium mb-4">سجل المعاملات</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">النوع</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الوصف</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.transactions?.map(transaction => (
              <tr key={transaction.id}>
                <td className="px-6 py-4 text-sm text-gray-900">{transaction.date}</td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {transaction.type === 'commission' ? 'عمولة' : 'رسوم'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">عمولة من {transaction.pharmacy}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{transaction.amount.toLocaleString()} ج.س</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    transaction.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {transaction.status === 'completed' ? 'مكتمل' : 'معلق'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// تبويب التقارير
const ReportsTab = ({ data }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="font-medium mb-3">تقرير الأداء المالي</h4>
          <p className="text-sm text-gray-600 mb-4">تحليل شامل للأداء المالي للمنصة</p>
          <button className="w-full bg-navy-600 text-white py-2 rounded-lg hover:bg-navy-700">
            تحميل التقرير
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="font-medium mb-3">كشف حسابات الصيدليات</h4>
          <p className="text-sm text-gray-600 mb-4">تفاصيل العمولات والحسابات</p>
          <button className="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600">
            تحميل الكشف
          </button>
        </div>
      </div>
    </div>
  );
};

export default Finance;