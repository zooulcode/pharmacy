import React, { useState } from 'react';
import { FiBarChart2, FiTrendingUp, FiCalendar } from 'react-icons/fi';

const SalesChart = ({ period = 'week' }) => {
  const [selectedPeriod, setSelectedPeriod] = useState(period);

  const data = {
    week: {
      labels: ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      sales: [1200, 1900, 1500, 2100, 1800, 2400, 2000],
      orders: [45, 62, 58, 71, 65, 83, 76]
    },
    month: {
      labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'],
      sales: [6800, 7200, 8100, 7900],
      orders: [280, 310, 350, 330]
    },
    year: {
      labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
      sales: [25000, 28000, 32000, 29000, 35000, 38000, 42000, 40000, 45000, 48000, 52000, 55000],
      orders: [1200, 1350, 1500, 1400, 1650, 1800, 1950, 1850, 2050, 2150, 2300, 2400]
    }
  };

  const chartData = data[selectedPeriod];
  const maxSales = Math.max(...chartData.sales);
  const maxOrders = Math.max(...chartData.orders);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <FiBarChart2 className="text-navy-600 ml-2" />
          <h3 className="text-lg font-medium text-gray-900">تقارير المبيعات</h3>
        </div>
        
        <div className="flex space-x-2 space-x-reverse">
          {['week', 'month', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-navy-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {period === 'week' && 'أسبوعي'}
              {period === 'month' && 'شهري'}
              {period === 'year' && 'سنوي'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* مخطط المبيعات */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">المبيعات</h4>
            <div className="flex items-center text-green-500 text-sm">
              <FiTrendingUp className="ml-1" />
              <span>+15% عن الفترة الماضية</span>
            </div>
          </div>
          
          <div className="relative h-48">
            <div className="flex items-end justify-between h-full space-x-1 space-x-reverse">
              {chartData.sales.map((value, index) => {
                const height = (value / maxSales) * 140;
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-green-500 to-green-400 rounded-t transition-all duration-300 hover:from-green-600 hover:to-green-500"
                      style={{ height: `${height}px` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">
                      {chartData.labels[index]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* مخطط الطلبات */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">الطلبات</h4>
            <div className="flex items-center text-blue-500 text-sm">
              <FiTrendingUp className="ml-1" />
              <span>+12% عن الفترة الماضية</span>
            </div>
          </div>
          
          <div className="relative h-48">
            <div className="flex items-end justify-between h-full space-x-1 space-x-reverse">
              {chartData.orders.map((value, index) => {
                const height = (value / maxOrders) * 140;
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all duration-300 hover:from-blue-600 hover:to-blue-500"
                      style={{ height: `${height}px` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">
                      {chartData.labels[index]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* الإحصائيات السريعة */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-navy-600">
            {chartData.sales.reduce((a, b) => a + b, 0).toLocaleString()} ج.س
          </div>
          <div className="text-sm text-gray-500">إجمالي المبيعات</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {chartData.orders.reduce((a, b) => a + b, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">إجمالي الطلبات</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            {Math.round(chartData.sales.reduce((a, b) => a + b, 0) / chartData.orders.reduce((a, b) => a + b, 0))} ج.س
          </div>
          <div className="text-sm text-gray-500">متوسط قيمة الطلب</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">+15%</div>
          <div className="text-sm text-gray-500">معدل النمو</div>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;