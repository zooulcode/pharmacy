import React from 'react';
import { FiTrendingUp, FiShoppingCart, FiUsers, FiDollarSign } from 'react-icons/fi';

const StatsChart = ({ type = 'sales', data = [], height = 300 }) => {
  // بيانات نموذجية للرسم البياني
  const defaultData = {
    sales: [
      { day: 'السبت', value: 1200 },
      { day: 'الأحد', value: 1900 },
      { day: 'الإثنين', value: 1500 },
      { day: 'الثلاثاء', value: 2100 },
      { day: 'الأربعاء', value: 1800 },
      { day: 'الخميس', value: 2400 },
      { day: 'الجمعة', value: 2000 }
    ],
    orders: [
      { day: 'السبت', value: 45 },
      { day: 'الأحد', value: 62 },
      { day: 'الإثنين', value: 58 },
      { day: 'الثلاثاء', value: 71 },
      { day: 'الأربعاء', value: 65 },
      { day: 'الخميس', value: 83 },
      { day: 'الجمعة', value: 76 }
    ],
    users: [
      { day: 'السبت', value: 23 },
      { day: 'الأحد', value: 41 },
      { day: 'الإثنين', value: 35 },
      { day: 'الثلاثاء', value: 52 },
      { day: 'الأربعاء', value: 47 },
      { day: 'الخميس', value: 68 },
      { day: 'الجمعة', value: 59 }
    ]
  };

  const chartData = data.length > 0 ? data : defaultData[type];
  const maxValue = Math.max(...chartData.map(item => item.value));
  
  const getChartIcon = () => {
    switch (type) {
      case 'sales': return <FiDollarSign className="text-green-500" />;
      case 'orders': return <FiShoppingCart className="text-blue-500" />;
      case 'users': return <FiUsers className="text-purple-500" />;
      default: return <FiTrendingUp className="text-navy-500" />;
    }
  };

  const getChartColor = () => {
    switch (type) {
      case 'sales': return 'bg-green-500';
      case 'orders': return 'bg-blue-500';
      case 'users': return 'bg-purple-500';
      default: return 'bg-navy-500';
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          {getChartIcon()}
          <h3 className="text-lg font-medium text-gray-900 mr-2">
            {type === 'sales' && 'المبيعات'}
            {type === 'orders' && 'الطلبات'}
            {type === 'users' && 'المستخدمين'}
          </h3>
        </div>
        <span className="text-sm text-gray-500">آخر 7 أيام</span>
      </div>
      
      <div className="relative" style={{ height: `${height}px` }}>
        <div className="flex items-end justify-between h-full space-x-2 space-x-reverse">
          {chartData.map((item, index) => {
            const barHeight = (item.value / maxValue) * (height - 40);
            return (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className={`w-full rounded-t ${getChartColor()} transition-all duration-300 hover:opacity-80`}
                  style={{ height: `${barHeight}px` }}
                  title={`${item.value} ${type === 'sales' ? 'ج.س' : ''}`}
                ></div>
                <span className="text-xs text-gray-500 mt-2">{item.day}</span>
                <span className="text-xs font-medium text-gray-700">
                  {item.value}{type === 'sales' && 'ج.س'}
                </span>
              </div>
            );
          })}
        </div>
        
        {/* الخطوط الأفقية */}
        <div className="absolute inset-0 pointer-events-none">
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
            <div
              key={index}
              className="absolute left-0 right-0 border-t border-gray-200"
              style={{ bottom: `${ratio * 100}%` }}
            >
              <span className="absolute left-0 text-xs text-gray-400 transform -translate-y-1/2">
                {Math.round(maxValue * ratio)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsChart;