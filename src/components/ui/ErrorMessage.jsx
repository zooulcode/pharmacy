import React from 'react';
import { FiAlertCircle } from 'react-icons/fi';

const ErrorMessage = ({ message, onRetry, className = '' }) => {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-center">
        <FiAlertCircle className="h-5 w-5 text-red-400 ml-3" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-red-800">حدث خطأ</h3>
          <p className="text-sm text-red-600 mt-1">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-red-100 text-red-700 px-3 py-1 rounded text-sm hover:bg-red-200 transition-colors"
          >
            إعادة المحاولة
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;