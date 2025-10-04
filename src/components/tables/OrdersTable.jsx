import React from 'react';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiEye } from 'react-icons/fi';

const OrdersTable = ({ orders = [], compact = false, onViewDetails }) => {
  // بيانات نموذجية إذا لم يتم توفير بيانات
  const defaultOrders = [
    {
      id: 1,
      orderNumber: 'ORD-001',
      customer: { name: 'أحمد محمد', phone: '0912345678' },
      pharmacy: { name: 'صيدلية النور', city: 'الخرطوم' },
      totalAmount: 150,
      status: 'pending',
      createdAt: new Date().toISOString(),
      items: [{ medicine: { name: 'بانادول' }, quantity: 2, price: 75 }]
    },
    {
      id: 2,
      orderNumber: 'ORD-002',
      customer: { name: 'فاطمة علي', phone: '0912345679' },
      pharmacy: { name: 'صيدلية الشفاء', city: 'أم درمان' },
      totalAmount: 230,
      status: 'confirmed',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      items: [
        { medicine: { name: 'فيتامين سي' }, quantity: 1, price: 80 },
        { medicine: { name: 'كريم مرطب' }, quantity: 1, price: 150 }
      ]
    }
  ];

  const data = orders.length > 0 ? orders : defaultOrders;

  const getStatusInfo = (status) => {
    const statusConfig = {
      pending: { color: 'bg-amber-100 text-amber-800', icon: FiClock, label: 'قيد الانتظار' },
      confirmed: { color: 'bg-blue-100 text-blue-800', icon: FiCheckCircle, label: 'تم التأكيد' },
      preparing: { color: 'bg-purple-100 text-purple-800', icon: FiPackage, label: 'قيد التجهيز' },
      ready: { color: 'bg-teal-100 text-teal-800', icon: FiPackage, label: 'جاهز للتسليم' },
      out_for_delivery: { color: 'bg-orange-100 text-orange-800', icon: FiTruck, label: 'قيد التوصيل' },
      delivered: { color: 'bg-green-100 text-green-800', icon: FiCheckCircle, label: 'تم التسليم' },
      cancelled: { color: 'bg-red-100 text-red-800', icon: FiClock, label: 'ملغي' }
    };
    
    return statusConfig[status] || statusConfig.pending;
  };

  if (compact) {
    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">رقم الطلب</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">العميل</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">المبلغ</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.slice(0, 5).map((order) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    #{order.orderNumber}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">
                    <div>{order.customer?.name}</div>
                    <div className="text-gray-500">{order.customer?.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {order.totalAmount} ج.س
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                      <StatusIcon className="ml-1" size={12} />
                      {statusInfo.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onViewDetails && onViewDetails(order)}
                      className="text-navy-600 hover:text-navy-900 text-sm font-medium"
                    >
                      <FiEye size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الطلب
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                العميل
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الصيدلية
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                المبلغ
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الحالة
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                التاريخ
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      #{order.orderNumber}
                    </div>
                    <div className="text-sm text-gray-500">
                      {order.items?.length} منتج
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {order.customer?.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {order.customer?.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {order.pharmacy?.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {order.pharmacy?.city}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.totalAmount} ج.س
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
                      <StatusIcon className="ml-1" size={14} />
                      {statusInfo.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => onViewDetails && onViewDetails(order)}
                      className="text-navy-600 hover:text-navy-900 mr-4"
                    >
                      عرض
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;