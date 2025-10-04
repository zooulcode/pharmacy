import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { adminAPI } from '../../utils/api';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import SuccessMessage from '../../components/ui/SuccessMessage';
import { FiUser, FiMapPin, FiHome, FiFileText, FiClock, FiSave, FiArrowRight } from 'react-icons/fi';

const AddPharmacy = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // بيانات المستخدم الأساسية
  const [userData, setUserData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    first_name: '',
    last_name: '',
    phone: ''
  });

  // بيانات الصيدلية
  const [pharmacyData, setPharmacyData] = useState({
    name: '',
    license_number: '',
    commercial_register: '',
    owner_national_id: '',
    address: '',
    city: '',
    state: '',
    phone: '',
    whatsapp: '',
    description: '',
    latitude: '',
    longitude: '',
    opening_hours: {
      monday: '08:00-20:00',
      tuesday: '08:00-20:00',
      wednesday: '08:00-20:00',
      thursday: '08:00-20:00',
      friday: '08:00-20:00',
      saturday: '08:00-20:00',
      sunday: '10:00-18:00'
    }
  });

  const [currentStep, setCurrentStep] = useState(1);

  const handleUserDataChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePharmacyDataChange = (e) => {
    const { name, value } = e.target;
    setPharmacyData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOpeningHoursChange = (day, value) => {
    setPharmacyData(prev => ({
      ...prev,
      opening_hours: {
        ...prev.opening_hours,
        [day]: value
      }
    }));
  };

  const validateStep1 = () => {
    const errors = [];

    if (!userData.email) errors.push('البريد الإلكتروني مطلوب');
    else if (!/\S+@\S+\.\S+/.test(userData.email)) errors.push('صيغة البريد الإلكتروني غير صحيحة');

    if (!userData.password) errors.push('كلمة المرور مطلوبة');
    else if (userData.password.length < 6) errors.push('كلمة المرور يجب أن تكون 6 أحرف على الأقل');

    if (userData.password !== userData.confirmPassword) errors.push('كلمات المرور غير متطابقة');

    if (!userData.first_name) errors.push('الاسم الأول مطلوب');
    if (!userData.last_name) errors.push('الاسم الأخير مطلوب');
    if (!userData.phone) errors.push('رقم الهاتف مطلوب');

    return errors;
  };

  const validateStep2 = () => {
    const errors = [];

    if (!pharmacyData.name) errors.push('اسم الصيدلية مطلوب');
    if (!pharmacyData.license_number) errors.push('رقم الترخيص مطلوب');
    if (!pharmacyData.commercial_register) errors.push('السجل التجاري مطلوب');
    if (!pharmacyData.owner_national_id) errors.push('رقم الهوية الوطنية للمالك مطلوب');
    if (!pharmacyData.address) errors.push('العنوان مطلوب');
    if (!pharmacyData.city) errors.push('المدينة مطلوبة');
    if (!pharmacyData.phone) errors.push('هاتف الصيدلية مطلوب');

    // التحقق من تنسيق أوقات العمل
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]-([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    Object.entries(pharmacyData.opening_hours).forEach(([day, time]) => {
      if (time && !timeRegex.test(time)) {
        errors.push(`تنسيق الوقت غير صحيح لـ ${getArabicDayName(day)}`);
      }
    });

    return errors;
  };

  const getArabicDayName = (day) => {
    const days = {
      monday: 'الإثنين',
      tuesday: 'الثلاثاء',
      wednesday: 'الأربعاء',
      thursday: 'الخميس',
      friday: 'الجمعة',
      saturday: 'السبت',
      sunday: 'الأحد'
    };
    return days[day] || day;
  };

  const handleNextStep = () => {
    const errors = validateStep1();
    if (errors.length > 0) {
      setError(errors.join('، '));
      return;
    }
    setError('');
    setCurrentStep(2);
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateStep2();
    if (errors.length > 0) {
      setError(errors.join('، '));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const submitData = {
        ...userData,
        role: 'pharmacy',
        created_by_admin: true,
        pharmacy: {
          ...pharmacyData,
          latitude: pharmacyData.latitude ? parseFloat(pharmacyData.latitude) : null,
          longitude: pharmacyData.longitude ? parseFloat(pharmacyData.longitude) : null
        }
      };

      // حذف confirmPassword قبل الإرسال
      delete submitData.confirmPassword;

      const response = await adminAPI.createUser(submitData);
      
      setSuccess('تم إنشاء الصيدلية بنجاح!');
      setTimeout(() => {
        navigate('/admin/pharmacies');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء إنشاء الصيدلية');
    } finally {
      setLoading(false);
    }
  };

  const openingHoursFields = [
    { key: 'monday', label: 'الإثنين' },
    { key: 'tuesday', label: 'الثلاثاء' },
    { key: 'wednesday', label: 'الأربعاء' },
    { key: 'thursday', label: 'الخميس' },
    { key: 'friday', label: 'الجمعة' },
    { key: 'saturday', label: 'السبت' },
    { key: 'sunday', label: 'الأحد' }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow">
        {/* الهيدر */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إضافة صيدلية جديدة</h1>
              <p className="text-gray-600 mt-1">أدخل بيانات صاحب الصيدلية والبيانات الأساسية للصيدلية</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                1
              </div>
              <div className="w-12 h-1 bg-gray-300"></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                2
              </div>
            </div>
          </div>
        </div>

        {/* المحتوى */}
        <div className="p-6">
          {error && <ErrorMessage message={error} className="mb-6" />}
          {success && <SuccessMessage message={success} className="mb-6" />}

          <form onSubmit={handleSubmit}>
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* البريد الإلكتروني */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={userData.email}
                      onChange={handleUserDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="example@domain.com"
                    />
                  </div>

                  {/* كلمة المرور */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      كلمة المرور *
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={userData.password}
                      onChange={handleUserDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="6 أحرف على الأقل"
                    />
                  </div>

                  {/* تأكيد كلمة المرور */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      تأكيد كلمة المرور *
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={userData.confirmPassword}
                      onChange={handleUserDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="أعد إدخال كلمة المرور"
                    />
                  </div>

                  {/* الاسم الأول */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الأول *
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={userData.first_name}
                      onChange={handleUserDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="الاسم الأول"
                    />
                  </div>

                  {/* الاسم الأخير */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الأخير *
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      value={userData.last_name}
                      onChange={handleUserDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="الاسم الأخير"
                    />
                  </div>

                  {/* رقم الهاتف */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الهاتف *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone}
                      onChange={handleUserDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="05XXXXXXXX"
                    />
                  </div>
                </div>

                {/* زر التالي */}
                <div className="flex justify-end pt-6">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center"
                  >
                    التالي
                    <FiArrowRight className="mr-2" />
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* اسم الصيدلية */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      اسم الصيدلية *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={pharmacyData.name}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="اسم الصيدلية الرسمي"
                    />
                  </div>

                  {/* رقم الترخيص */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الترخيص *
                    </label>
                    <input
                      type="text"
                      name="license_number"
                      value={pharmacyData.license_number}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="رقم الترخيص الصحي"
                    />
                  </div>

                  {/* السجل التجاري */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      السجل التجاري *
                    </label>
                    <input
                      type="text"
                      name="commercial_register"
                      value={pharmacyData.commercial_register}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="رقم السجل التجاري"
                    />
                  </div>

                  {/* الهوية الوطنية */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الهوية الوطنية للمالك *
                    </label>
                    <input
                      type="text"
                      name="owner_national_id"
                      value={pharmacyData.owner_national_id}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="١٠ أرقام"
                    />
                  </div>

                  {/* العنوان */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان التفصيلي *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={pharmacyData.address}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="الشارع، الحي، الرمز البريدي"
                    />
                  </div>

                  {/* المدينة */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      المدينة *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={pharmacyData.city}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="المدينة"
                    />
                  </div>

                  {/* المنطقة */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      المنطقة
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={pharmacyData.state}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="المنطقة"
                    />
                  </div>

                  {/* هاتف الصيدلية */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      هاتف الصيدلية *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={pharmacyData.phone}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="05XXXXXXXX"
                    />
                  </div>

                  {/* واتساب */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الواتساب
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={pharmacyData.whatsapp}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="05XXXXXXXX"
                    />
                  </div>

                  {/* الإحداثيات */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      خط العرض (Latitude)
                    </label>
                    <input
                      type="number"
                      step="any"
                      name="latitude"
                      value={pharmacyData.latitude}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="24.7136"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      خط الطول (Longitude)
                    </label>
                    <input
                      type="number"
                      step="any"
                      name="longitude"
                      value={pharmacyData.longitude}
                      onChange={handlePharmacyDataChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="46.6753"
                    />
                  </div>

                  {/* الوصف */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      وصف الصيدلية
                    </label>
                    <textarea
                      name="description"
                      value={pharmacyData.description}
                      onChange={handlePharmacyDataChange}
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="وصف مختصر للصيدلية والخدمات المقدمة..."
                    />
                  </div>
                </div>

                {/* أوقات العمل */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <FiClock className="ml-2" />
                    أوقات العمل
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {openingHoursFields.map(({ key, label }) => (
                      <div key={key}>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {label}
                        </label>
                        <input
                          type="text"
                          value={pharmacyData.opening_hours[key]}
                          onChange={(e) => handleOpeningHoursChange(key, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="08:00-20:00"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-2">استخدم التنسيق: HH:MM-HH:MM (مثال: 08:00-20:00)</p>
                </div>

                {/* أزرار التنقل */}
                <div className="flex justify-between pt-6">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    السابق
                  </button>
                  
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => navigate('/admin/pharmacies')}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                      إلغاء
                    </button>
                    
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 flex items-center"
                    >
                      {loading ? (
                        <LoadingSpinner size="small" />
                      ) : (
                        <>
                          <FiSave className="ml-2" />
                          إنشاء الصيدلية
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPharmacy;