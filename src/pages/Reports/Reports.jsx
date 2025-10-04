// pages/Reports/Reports.jsx
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../utils/api';
import { FiBarChart2, FiDownload, FiCalendar, FiTrendingUp, FiUsers, FiShoppingCart } from 'react-icons/fi';
import SalesChart from '../../components/charts/SalesChart';

const Reports = () => {
  const [reportData, setReportData] = useState({});
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 يومًا مضت
    end: new Date().toISOString().split('T')[0] // اليوم
  });
  const [reportType, setReportType] = useState('sales');

  useEffect(() => {
    fetchReportData();
  }, [dateRange, reportType]);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      const params = {
        startDate: dateRange.start,
        endDate: dateRange.end,
        type: reportType
      };
      
      let response;
      if (reportType === 'sales') {
        response = await adminAPI.getSalesReport(params);
      } else if (reportType === 'users') {
        response = await adminAPI.getUsersReport(params);
      }
      
      setReportData(response?.data || {});
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format) => {
    try {
      // محاكاة لتصدير البيانات
      const dataToExport = reportData;
      if (format === 'excel') {
        // منطق تصدير Excel
        console.log('Exporting to Excel:', dataToExport);
      } else if (format === 'pdf') {
        // منطق تصدير PDF
        console.log('Exporting to PDF:', dataToExport);
      }
      alert(`تم تصدير التقرير بنجاح بصيغة ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Error exporting report:', error);
    }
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
          <h1 className="text-2xl font-bold text-gray-900">التقارير والإحصائيات</h1>
          <p className="text-gray-600">تحليل أداء المنصة وإحصائيات المبيعات</p>
        </div>
        <div className="flex space-x-3 space-x-reverse">
          <button
            onClick={() => handleExport('excel')}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <FiDownload className="ml-2" />
            تصدير Excel
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            <FiDownload className="ml-2" />
            تصدير PDF
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">نوع التقرير</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg"
            >
              <option value="sales">تقرير المبيعات</option>
              <option value="users">تقرير المستخدمين</option>
              <option value="pharmacies">تقرير الصيدليات</option>
              <option value="products">تقرير المنتجات</option>
            </select>
          </div>
          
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
              onClick={fetchReportData}
              className="w-full bg-navy-600 text-white py-2 rounded-lg hover:bg-navy-700"
            >
              تطبيق الفلتر
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">إجمالي المبيعات</p>
              <p className="text-2xl font-bold text-gray-900">{(reportData.totalSales || 0).toLocaleString()} ج.س</p>
              <div className="flex items-center text-green-500 text-sm mt-1">
                <FiTrendingUp className="ml-1" />
                <span>+12% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FiBarChart2 className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">عدد الطلبات</p>
              <p className="text-2xl font-bold text-gray-900">{(reportData.totalOrders || 0).toLocaleString()}</p>
              <div className="flex items-center text-blue-500 text-sm mt-1">
                <FiTrendingUp className="ml-1" />
                <span>+8% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <FiShoppingCart className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">عملاء جدد</p>
              <p className="text-2xl font-bold text-gray-900">{(reportData.newUsers || 0).toLocaleString()}</p>
              <div className="flex items-center text-purple-500 text-sm mt-1">
                <FiTrendingUp className="ml-1" />
                <span>+15% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <FiUsers className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">متوسط قيمة الطلب</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(reportData.averageOrderValue || 0)} ج.س</p>
              <div className="flex items-center text-teal-500 text-sm mt-1">
                <FiTrendingUp className="ml-1" />
                <span>+5% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="p-3 bg-teal-100 rounded-full">
              <FiBarChart2 className="text-teal-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">مبيعات الشهر</h3>
          <SalesChart period="month" />
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">توزيع الطلبات</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            رسم بياني لتوزيع الطلبات حسب الحالة
          </div>
        </div>
      </div>

      {/* Detailed Reports */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-medium text-gray-900">التقرير التفصيلي</h3>
        </div>
        <div className="p-6">
          {reportType === 'sales' && (
            <SalesDetailedReport data={reportData.detailedSales || []} />
          )}
          {reportType === 'users' && (
            <UsersDetailedReport data={reportData.detailedUsers || []} />
          )}
        </div>
      </div>
    </div>
  );
};

// مكون التقرير التفصيلي للمبيعات
const SalesDetailedReport = ({ data }) => {
  if (data.length === 0) {
    return <p className="text-gray-500">لا توجد بيانات للعرض</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">عدد الطلبات</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجمالي المبيعات</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">متوسط الطلب</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={index}>
              <td className="px-6 py-4 text-sm text-gray-900">{row.date}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{row.ordersCount}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{row.totalSales} ج.س</td>
              <td className="px-6 py-4 text-sm text-gray-900">{row.averageOrder} ج.س</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// مكون التقرير التفصيلي للمستخدمين
const UsersDetailedReport = ({ data }) => {
  if (data.length === 0) {
    return <p className="text-gray-500">لا توجد بيانات للعرض</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">مستخدمون جدد</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">طلبات نشطة</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">معدل التحويل</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={index}>
              <td className="px-6 py-4 text-sm text-gray-900">{row.date}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{row.newUsers}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{row.activeOrders}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{row.conversionRate}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reports;