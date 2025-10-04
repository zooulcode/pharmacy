// pages/Checkout/Checkout.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ordersAPI, addressesAPI } from '../../utils/api';
import { FiMapPin, FiPhone, FiUser, FiCreditCard, FiArrowLeft } from 'react-icons/fi';

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [newAddress, setNewAddress] = useState({
    title: '',
    address: '',
    city: '',
    phone: '',
    isDefault: false
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    loadCart();
    loadAddresses();
  }, [isAuthenticated, navigate]);

  const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const loadAddresses = async () => {
    try {
      const response = await addressesAPI.getMyAddresses();
      setAddresses(response.data);
      const defaultAddress = response.data.find(addr => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddress(defaultAddress.id);
      }
    } catch (error) {
      console.error('Error loading addresses:', error);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const response = await addressesAPI.create(newAddress);
      setAddresses([...addresses, response.data]);
      setSelectedAddress(response.data.id);
      setNewAddress({ title: '', address: '', city: '', phone: '', isDefault: false });
      setShowAddressForm(false);
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert('يرجى اختيار عنوان التوصيل');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          medicineId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddressId: selectedAddress,
        paymentMethod,
        notes
      };

      const response = await ordersAPI.create(orderData);
      
      // Clear cart after successful order
      localStorage.removeItem('cart');
      setCart([]);
      
      navigate('/order-success', { state: { order: response.data } });
    } catch (error) {
      console.error('Error placing order:', error);
      alert('حدث خطأ أثناء تقديم الطلب');
    } finally {
      setLoading(false);
    }
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getDeliveryFee = () => {
    return 5; // رسوم توصيل ثابتة
  };

  const getGrandTotal = () => {
    return getTotal() + getDeliveryFee();
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-navy-600 mb-4"
          >
            <FiArrowLeft className="ml-1" />
            العودة
          </button>
          <h1 className="text-2xl font-bold text-gray-900">إكمال الطلب</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Details */}
          <div className="lg:col-span-2">
            {/* Address Selection */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-lg font-medium mb-4">عنوان التوصيل</h2>
              
              {addresses.length > 0 && (
                <div className="space-y-3 mb-4">
                  {addresses.map(address => (
                    <label key={address.id} className="flex items-start p-3 border rounded-lg cursor-pointer hover:border-navy-600">
                      <input
                        type="radio"
                        name="address"
                        value={address.id}
                        checked={selectedAddress === address.id}
                        onChange={(e) => setSelectedAddress(e.target.value)}
                        className="mt-1 ml-3"
                      />
                      <div>
                        <div className="font-medium">{address.title}</div>
                        <div className="text-sm text-gray-600">{address.address}</div>
                        <div className="text-sm text-gray-600">{address.city}</div>
                        <div className="text-sm text-gray-600">{address.phone}</div>
                        {address.isDefault && (
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">افتراضي</span>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              )}

              <button
                onClick={() => setShowAddressForm(!showAddressForm)}
                className="text-navy-600 hover:text-navy-700 font-medium"
              >
                + إضافة عنوان جديد
              </button>

              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="mt-4 p-4 border rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">عنوان مخصص</label>
                      <input
                        type="text"
                        value={newAddress.title}
                        onChange={(e) => setNewAddress({ ...newAddress, title: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-lg"
                        placeholder="مثل: المنزل، العمل..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">المدينة</label>
                      <input
                        type="text"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">العنوان التفصيلي</label>
                      <textarea
                        value={newAddress.address}
                        onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                        rows="3"
                        className="w-full p-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                      <input
                        type="tel"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={newAddress.isDefault}
                        onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                        className="ml-2"
                      />
                      <label className="text-sm text-gray-700">تعيين كافتراضي</label>
                    </div>
                  </div>
                  <div className="flex space-x-3 space-x-reverse mt-4">
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg"
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-navy-600 text-white rounded-lg"
                    >
                      حفظ العنوان
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-lg font-medium mb-4">طريقة الدفع</h2>
              <div className="space-y-3">
                <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:border-navy-600">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="ml-3"
                  />
                  <FiCreditCard className="ml-2" />
                  <span>الدفع عند الاستلام</span>
                </label>
                
                <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:border-navy-600 opacity-50">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    disabled
                    className="ml-3"
                  />
                  <FiCreditCard className="ml-2" />
                  <span>بطاقة ائتمان (قريباً)</span>
                </label>
              </div>
            </div>

            {/* Order Notes */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium mb-4">ملاحظات على الطلب</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
                placeholder="أي ملاحظات إضافية حول الطلب..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
              />
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h2 className="text-lg font-medium mb-4">ملخص الطلب</h2>
              
              <div className="space-y-3 mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-gray-500 text-sm">{item.quantity} × {item.price} ج.س</div>
                    </div>
                    <div className="font-medium">{item.quantity * item.price} ج.س</div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between">
                  <span>المجموع:</span>
                  <span>{getTotal()} ج.س</span>
                </div>
                <div className="flex justify-between">
                  <span>رسوم التوصيل:</span>
                  <span>{getDeliveryFee()} ج.س</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>الإجمالي:</span>
                  <span className="text-navy-600">{getGrandTotal()} ج.س</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading || cart.length === 0}
                className="w-full bg-teal-500 text-white py-3 rounded-lg font-medium mt-6 hover:bg-teal-600 disabled:opacity-50"
              >
                {loading ? 'جاري تقديم الطلب...' : 'تأكيد الطلب'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;