import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const SuccessMessage = ({ message, className = '' }) => {
  return (
    <div className={`bg-green-50 border border-green-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-center">
        <FiCheckCircle className="h-5 w-5 text-green-400 ml-3" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-green-800">تم بنجاح</h3>
          <p className="text-sm text-green-600 mt-1">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default SuccessMessage;