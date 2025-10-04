import React, { useState, useEffect } from 'react';
import { FiSave, FiRefreshCw, FiAlertTriangle } from 'react-icons/fi';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    platform_fee_percentage: '5',
    delivery_fee: '5.00',
    min_order_amount: '10.00',
    max_delivery_distance: '50',
    order_auto_cancel_hours: '24',
    maintenance_mode: false,
    registration_enabled: true
  });
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // تحميل الإعدادات من API
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      // محاكاة لتحميل الإعدادات من API
      setTimeout(() => {
        setSettings({
          platform_fee_percentage: '5',
          delivery_fee: '5.00',
          min_order_amount: '10.00',
          max_delivery_distance: '50',
          order_auto_cancel_hours: '24',
          maintenance_mode: false,
          registration_enabled: true
        });
      }, 500);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      // محاكاة لحفظ الإعدادات في API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage('تم حفظ الإعدادات بنجاح');
    } catch (error) {
      setMessage('حدث خطأ أثناء حفظ الإعدادات');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('هل أنت متأكد من إعادة التعيين إلى الإعدادات الافتراضية؟')) {
      setSettings({
        platform_fee_percentage: '5',
        delivery_fee: '5.00',
        min_order_amount: '10.00',
        max_delivery_distance: '50',
        order_auto_cancel_hours: '24',
        maintenance_mode: false,
        registration_enabled: true
      });
      setMessage('تم إعادة التعيين إلى الإعدادات الافتراضية');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">إعدادات النظام</h1>
        <p className="text-gray-600">إدارة إعدادات المنصة العامة</p>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('خطأ') 
            ? 'bg-red-50 text-red-700 border border-red-200' 
            : 'bg-green-50 text-green-700 border border-green-200'
        }`}>
          {message}
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">الإعدادات العامة</h3>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                نسبة عمولة المنصة (%)
              </label>
              <input
                type="number"
                min="0"
                max="50"
                step="0.1"
                value={settings.platform_fee_percentage}
                onChange={(e) => setSettings({ ...settings, platform_fee_percentage: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رسوم التوصيل الافتراضية (ج.س)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={settings.delivery_fee}
                onChange={(e) => setSettings({ ...settings, delivery_fee: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                أقل مبلغ للطلب (ج.س)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={settings.min_order_amount}
                onChange={(e) => setSettings({ ...settings, min_order_amount: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                أقصى مسافة للتوصيل (كم)
              </label>
              <input
                type="number"
                min="0"
                value={settings.max_delivery_distance}
                onChange={(e) => setSettings({ ...settings, max_delivery_distance: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ساعات الإلغاء التلقائي للطلبات
            </label>
            <input
              type="number"
              min="1"
              max="168"
              value={settings.order_auto_cancel_hours}
              onChange={(e) => setSettings({ ...settings, order_auto_cancel_hours: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
            />
            <p className="text-sm text-gray-500 mt-1">عدد الساعات قبل إلغاء الطلب تلقائياً إذا لم يتم تأكيده</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={settings.maintenance_mode}
                onChange={(e) => setSettings({ ...settings, maintenance_mode: e.target.checked })}
                className="rounded border-gray-300 text-navy-600 focus:ring-navy-500 ml-2"
              />
              <label className="text-sm font-medium text-gray-700">وضع الصيانة</label>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={settings.registration_enabled}
                onChange={(e) => setSettings({ ...settings, registration_enabled: e.target.checked })}
                className="rounded border-gray-300 text-navy-600 focus:ring-navy-500 ml-2"
              />
              <label className="text-sm font-medium text-gray-700">السماح بالتسجيل</label>
            </div>
          </div>
        </div>
      </div>

      {/* إعدادات إضافية */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">إعدادات الأمان</h3>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              مدة انتهاء جلسة المستخدم (دقيقة)
            </label>
            <input
              type="number"
              min="5"
              max="1440"
              defaultValue="30"
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الحد الأقصى لمحاولات تسجيل الدخول
            </label>
            <input
              type="number"
              min="1"
              max="10"
              defaultValue="5"
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500"
            />
          </div>
        </div>
      </div>

      {/* إعدادات الإشعارات */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">إعدادات الإشعارات</h3>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">إشعارات البريد الإلكتروني</label>
              <p className="text-sm text-gray-500">إرسال إشعارات عبر البريد الإلكتروني</p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-gray-300 text-navy-600 focus:ring-navy-500"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">إشعارات SMS</label>
              <p className="text-sm text-gray-500">إرسال إشعارات عبر الرسائل النصية</p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-gray-300 text-navy-600 focus:ring-navy-500"
            />
          </div>
        </div>
      </div>

      {/* أزرار الحفظ */}
      <div className="flex justify-end space-x-3 space-x-reverse">
        <button
          onClick={handleReset}
          className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <FiRefreshCw className="ml-2" />
          إعادة التعيين
        </button>
        
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center px-4 py-2 bg-navy-600 text-white rounded-lg hover:bg-navy-700 disabled:opacity-50"
        >
          <FiSave className="ml-2" />
          {loading ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
        </button>
      </div>

      {/* تحذير وضع الصيانة */}
      {settings.maintenance_mode && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-center">
            <FiAlertTriangle className="text-amber-400 ml-2" />
            <span className="text-amber-800 font-medium">المنصة في وضع الصيانة</span>
          </div>
          <p className="text-amber-700 text-sm mt-1">
            المستخدمون لن يتمكنوا من الوصول إلى المنصة حتى إلغاء وضع الصيانة
          </p>
        </div>
      )}
    </div>
  );
};

export default SystemSettings;