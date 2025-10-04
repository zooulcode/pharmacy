// pages/Unauthorized.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center">
          <FiAlertTriangle className="h-16 w-16 text-amber-500" />
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
          غير مصرح بالوصول
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          ليس لديك الصلاحيات الكافية للوصول إلى هذه الصفحة.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-navy-600 hover:bg-navy-700"
          >
            العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;