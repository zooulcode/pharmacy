// pages/Auth/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff, FiAlertCircle, FiMapPin, FiHome, FiFileText } from 'react-icons/fi';

const Register = () => {
  const [formData, setFormData] = useState({
    // بيانات المستخدم الأساسية
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'customer' // customer, pharmacy
  });

  // بيانات الصيدلية (تظهر فقط إذا كان role = 'pharmacy')
  const [pharmacyData, setPharmacyData] = useState({
    name: '',
    license_number: '',
    address: '',
    city: '',
    state: '',
    description: '',
    phone: '',
    whatsapp: ''
  });

  const [currentStep, setCurrentStep] = useState(1); // 1: بيانات المستخدم, 2: بيانات الصيدلية
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const validateUserData = () => {
    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return false;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return false;
    }

    if (!formData.first_name || !formData.last_name) {
      setError('الاسم الأول والاسم الأخير مطلوبان');
      return false;
    }

    return true;
  };

  const validatePharmacyData = () => {
    if (!pharmacyData.name || !pharmacyData.address || !pharmacyData.city) {
      setError('اسم الصيدلية والعنوان والمدينة مطلوبة');
      return false;
    }

    if (!pharmacyData.license_number) {
      setError('رقم الترخيص مطلوب');
      return false;
    }

    return true;
  };

  const handleUserDataSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validateUserData()) return;

    // إذا كان مستخدم عادي، أكمل التسجيل مباشرة
    if (formData.role === 'customer') {
      handleFinalSubmit();
    } else {
      // إذا كان صيدلية، انتقل لخطوة إدخال بيانات الصيدلية
      setCurrentStep(2);
    }
  };

  const handlePharmacyDataSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validatePharmacyData()) return;
    handleFinalSubmit();
  };

  const handleFinalSubmit = async () => {
    setLoading(true);

    const userData = {
      ...formData,
      ...(formData.role === 'pharmacy' && { pharmacy: pharmacyData })
    };

    const result = await register(userData);
    
    if (result.success) {
      // التوجيه حسب نوع المستخدم
      if (formData.role === 'customer') {
        navigate('/'); // الصفحة الرئيسية للمستخدم العادي
      } else {
        navigate('/pharmacy/dashboard'); // لوحة تحكم الصيدلية
      }
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePharmacyChange = (e) => {
    setPharmacyData({
      ...pharmacyData,
      [e.target.name]: e.target.value
    });
  };

  const goBack = () => {
    setCurrentStep(1);
    setError('');
  };

  // خطوة 1: بيانات المستخدم الأساسية
  const renderUserForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handleUserDataSubmit}>
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="flex">
            <FiAlertCircle className="h-5 w-5 text-red-400 ml-2" />
            <div className="text-sm text-red-700">{error}</div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {/* User Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            نوع الحساب
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-navy-500 focus:border-navy-500 sm:text-sm rounded-md"
          >
            <option value="customer">عميل</option>
            <option value="pharmacy">صاحب صيدلية</option>
          </select>
        </div>

        {/* First Name */}
        <div className="relative">
          <label htmlFor="first_name" className="sr-only">الاسم الأول</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiUser className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="first_name"
            name="first_name"
            type="text"
            required
            value={formData.first_name}
            onChange={handleChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="الاسم الأول"
          />
        </div>

        {/* Last Name */}
        <div className="relative">
          <label htmlFor="last_name" className="sr-only">الاسم الأخير</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiUser className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="last_name"
            name="last_name"
            type="text"
            required
            value={formData.last_name}
            onChange={handleChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="الاسم الأخير"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <label htmlFor="email" className="sr-only">البريد الإلكتروني</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiMail className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="البريد الإلكتروني"
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <label htmlFor="phone" className="sr-only">رقم الهاتف</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiPhone className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="رقم الهاتف"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <label htmlFor="password" className="sr-only">كلمة المرور</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiLock className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            required
            value={formData.password}
            onChange={handleChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="كلمة المرور"
          />
          <button
            type="button"
            className="absolute inset-y-0 left-0 pl-3 flex items-center"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <FiEyeOff className="h-5 w-5 text-gray-400" />
            ) : (
              <FiEye className="h-5 w-5 text-gray-400" />
            )}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <label htmlFor="confirmPassword" className="sr-only">تأكيد كلمة المرور</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiLock className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="تأكيد كلمة المرور"
          />
          <button
            type="button"
            className="absolute inset-y-0 left-0 pl-3 flex items-center"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? (
              <FiEyeOff className="h-5 w-5 text-gray-400" />
            ) : (
              <FiEye className="h-5 w-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* Terms and conditions */}
      <div className="flex items-center">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          required
          className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded ml-2"
        />
        <label htmlFor="terms" className="block text-sm text-gray-900">
          أوافق على{' '}
          <a href="#" className="text-navy-600 hover:text-navy-500">
            الشروط والأحكام
          </a>
        </label>
      </div>

      {/* Submit button */}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-navy-600 hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'جاري التحقق...' : (formData.role === 'pharmacy' ? 'التالي: بيانات الصيدلية' : 'إنشاء حساب')}
        </button>
      </div>
    </form>
  );

  // خطوة 2: بيانات الصيدلية
  const renderPharmacyForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handlePharmacyDataSubmit}>
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="flex">
            <FiAlertCircle className="h-5 w-5 text-red-400 ml-2" />
            <div className="text-sm text-red-700">{error}</div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 p-4 rounded-md mb-4">
        <h3 className="text-lg font-medium text-blue-800">بيانات الصيدلية</h3>
        <p className="text-sm text-blue-600 mt-1">يرجى إدخال المعلومات الدقيقة للصيدلية للموافقة عليها</p>
      </div>

      <div className="space-y-4">
        {/* Pharmacy Name */}
        <div className="relative">
          <label htmlFor="pharmacy_name" className="sr-only">اسم الصيدلية</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiHome className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={pharmacyData.name}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="اسم الصيدلية الرسمي"
          />
        </div>

        {/* License Number */}
        <div className="relative">
          <label htmlFor="license_number" className="sr-only">رقم الترخيص</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiFileText className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="license_number"
            name="license_number"
            type="text"
            required
            value={pharmacyData.license_number}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="رقم الترخيص الرسمي"
          />
        </div>

        {/* Address */}
        <div className="relative">
          <label htmlFor="address" className="sr-only">العنوان</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiMapPin className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="address"
            name="address"
            type="text"
            required
            value={pharmacyData.address}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="العنوان التفصيلي"
          />
        </div>

        {/* City */}
        <div className="relative">
          <label htmlFor="city" className="sr-only">المدينة</label>
          <input
            id="city"
            name="city"
            type="text"
            required
            value={pharmacyData.city}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="المدينة"
          />
        </div>

        {/* State */}
        <div className="relative">
          <label htmlFor="state" className="sr-only">الولاية</label>
          <input
            id="state"
            name="state"
            type="text"
            value={pharmacyData.state}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="المحافظة (اختياري)"
          />
        </div>

        {/* Pharmacy Phone */}
        <div className="relative">
          <label htmlFor="pharmacy_phone" className="sr-only">هاتف الصيدلية</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiPhone className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={pharmacyData.phone}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="هاتف الصيدلية (اختياري)"
          />
        </div>

        {/* WhatsApp */}
        <div className="relative">
          <label htmlFor="whatsapp" className="sr-only">واتساب</label>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiPhone className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            value={pharmacyData.whatsapp}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
            placeholder="رقم الواتساب (اختياري)"
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            وصف الصيدلية
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            value={pharmacyData.description}
            onChange={handlePharmacyChange}
            className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 sm:text-sm"
            placeholder="وصف مختصر عن الصيدلية والخدمات المقدمة..."
          />
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex space-x-4 space-x-reverse">
        <button
          type="button"
          onClick={goBack}
          className="flex-1 py-3 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500"
        >
          رجوع
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-navy-600 hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب الصيدلية'}
        </button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div>
          <div className="flex justify-center">
            <div className="bg-navy-600 text-white p-3 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-4m0 4h4" />
              </svg>
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {currentStep === 1 ? 'إنشاء حساب جديد' : 'بيانات الصيدلية'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {currentStep === 1 ? (
              <>
                أو{' '}
                <Link
                  to="/login"
                  className="font-medium text-navy-600 hover:text-navy-500"
                >
                  تسجيل الدخول إلى حسابك
                </Link>
              </>
            ) : (
              'خطوة 2 من 2 - معلومات الصيدلية'
            )}
          </p>
        </div>

        {/* Render appropriate form based on current step */}
        {currentStep === 1 ? renderUserForm() : renderPharmacyForm()}
      </div>
    </div>
  );
};

export default Register;