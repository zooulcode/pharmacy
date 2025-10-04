import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../../utils/api';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiSearch } from 'react-icons/fi';

const OrdersManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [filterStatus]);

  const fetchOrders = async () => {
    try {
      const params = filterStatus !== 'all' ? { status: filterStatus } : {};
      const response = await ordersAPI.getAll(params);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      fetchOrders();
      alert('تم تحديث حالة الطلب بنجاح');
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('حدث خطأ أثناء تحديث حالة الطلب');
    }
  };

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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">إدارة الطلبات</h1>
        <p className="text-gray-600">متابعة وإدارة طلبات العملاء</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-wrap items-center gap-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-navy-500"
          >
            <option value="all">جميع الحالات</option>
            <option value="pending">قيد الانتظار</option>
            <option value="confirmed">تم التأكيد</option>
            <option value="preparing">قيد التجهيز</option>
            <option value="ready">جاهز للتسليم</option>
            <option value="out_for_delivery">قيد التوصيل</option>
            <option value="delivered">تم التسليم</option>
            <option value="cancelled">ملغي</option>
          </select>
          
          <button
            onClick={fetchOrders}
            className="px-4 py-2 bg-navy-600 text-white rounded-lg hover:bg-navy-700"
          >
            تحديث
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => {
          const statusInfo = getStatusInfo(order.status);
          const StatusIcon = statusInfo.icon;

          return (
            <div key={order.id} className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      الطلب #{order.orderNumber}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleString('ar-SA')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color} flex items-center`}>
                      <StatusIcon className="ml-1" size={14} />
                      {statusInfo.label}
                    </span>
                    <span className="text-lg font-bold text-navy-600">
                      {order.totalAmount} ج.س
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">العميل</h4>
                    <p className="text-sm text-gray-900">{order.customer?.name}</p>
                    <p className="text-xs text-gray-500">{order.customer?.phone}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">الصيدلية</h4>
                    <p className="text-sm text-gray-900">{order.pharmacy?.name}</p>
                    <p className="text-xs text-gray-500">{order.pharmacy?.city}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">عنوان التوصيل</h4>
                    <p className="text-sm text-gray-900">{order.shippingAddress?.address}</p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">المنتجات</h4>
                  <div className="space-y-2">
                    {order.items?.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span>{item.medicine?.name} × {item.quantity}</span>
                        <span>{item.price * item.quantity} ج.س</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-navy-600 hover:text-navy-900 text-sm font-medium"
                  >
                    عرض التفاصيل
                  </button>
                  
                  <div className="flex items-center space-x-2 space-x-reverse">
                    {order.status === 'pending' && (
                      <>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'confirmed')}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                        >
                          تأكيد الطلب
                        </button>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'cancelled')}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
                        >
                          إلغاء الطلب
                        </button>
                      </>
                    )}
                    
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'preparing')}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                      >
                        بدء التجهيز
                      </button>
                    )}
                    
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="px-3 py-1 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700"
                      >
                        تم التجهيز
                      </button>
                    )}
                    
                    {order.status === 'ready' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'out_for_delivery')}
                        className="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700"
                      >
                        بدء التوصيل
                      </button>
                    )}
                    
                    {order.status === 'out_for_delivery' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                        className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                      >
                        تأكيد التسليم
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <FiPackage className="mx-auto text-gray-400 text-4xl mb-4" />
          <p className="text-gray-500">لا توجد طلبات</p>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusUpdate={updateOrderStatus}
        />
      )}
    </div>
  );
};

// مكون Modal لعرض تفاصيل الطلب
const OrderDetailsModal = ({ order, onClose, onStatusUpdate }) => {
  const statusInfo = getStatusInfo(order.status);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                تفاصيل الطلب #{order.orderNumber}
              </h3>
              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleString('ar-SA')}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">معلومات العميل</h4>
              <div className="space-y-1 text-sm">
                <p><strong>الاسم:</strong> {order.customer?.name}</p>
                <p><strong>الهاتف:</strong> {order.customer?.phone}</p>
                <p><strong>البريد:</strong> {order.customer?.email}</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">معلومات التوصيل</h4>
              <div className="space-y-1 text-sm">
                <p><strong>العنوان:</strong> {order.shippingAddress?.address}</p>
                <p><strong>المدينة:</strong> {order.shippingAddress?.city}</p>
                <p><strong>ملاحظات:</strong> {order.notes || 'لا توجد ملاحظات'}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <h4 className="font-medium text-gray-900 mb-3">المنتجات</h4>
            <div className="space-y-3">
              {order.items?.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.medicine?.name}</p>
                    <p className="text-sm text-gray-500">{item.medicine?.genericName}</p>
                  </div>
                  <div className="text-right">
                    <p>{item.quantity} × {item.price} ج.س</p>
                    <p className="font-medium">{item.quantity * item.price} ج.س</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between items-center mb-2">
              <span>المجموع:</span>
              <span>{order.subTotal} ج.س</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span>رسوم التوصيل:</span>
              <span>{order.deliveryFee} ج.س</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold">
              <span>الإجمالي:</span>
              <span>{order.totalAmount} ج.س</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  function getStatusInfo(status) {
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
  }
};

export default OrdersManagement;