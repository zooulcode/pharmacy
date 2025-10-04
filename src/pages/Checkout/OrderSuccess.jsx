// pages/Checkout/OrderSuccess.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FiCheckCircle, FiPackage, FiClock, FiMapPin } from 'react-icons/fi';

const OrderSuccess = () => {
  const location = useLocation();
  const { order } = location.state || {};

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">الطلب غير موجود</h2>
          <Link to="/" className="text-navy-600 hover:text-navy-700">العودة للصفحة الرئيسية</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <FiCheckCircle className="mx-auto text-green-500 text-6xl mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">تم تقديم طلبك بنجاح!</h1>
          <p className="text-gray-600 mb-6">رقم الطلب: <strong>#{order.orderNumber}</strong></p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-800">
              سنقوم بتوصيل طلبك خلال 24-48 ساعة. يمكنك متابعة حالة الطلب من خلال حسابك.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 border rounded-lg">
              <FiPackage className="mx-auto text-navy-600 text-2xl mb-2" />
              <div className="font-medium">{order.items?.length} منتج</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <FiClock className="mx-auto text-navy-600 text-2xl mb-2" />
              <div className="font-medium">24-48 ساعة</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <FiMapPin className="mx-auto text-navy-600 text-2xl mb-2" />
              <div className="font-medium">التوصيل للمنزل</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/orders"
              className="bg-navy-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-navy-700"
            >
              متابعة الطلبات
            </Link>
            <Link
              to="/"
              className="border border-navy-600 text-navy-600 px-6 py-3 rounded-lg font-medium hover:bg-navy-50"
            >
              مواصلة التسوق
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;