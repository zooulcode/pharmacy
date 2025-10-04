import React from 'react';

const StatCard = ({ title, value, icon: Icon, change, trend, loading = false }) => {
  const trendColor = trend === 'up' ? 'text-green-500' : 'text-red-500';
  const trendIcon = trend === 'up' ? '↗' : '↘';
  
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${trendColor}`}>
              <span>{trendIcon}</span>
              <span className="mr-1">{change}</span>
              <span>من الشهر الماضي</span>
            </div>
          )}
        </div>
        <div className="p-3 bg-navy-100 rounded-full">
          <Icon className="text-navy-600" size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;