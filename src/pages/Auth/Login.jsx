// pages/Auth/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({
  email: '',
  password: ''
});
const [showPassword, setShowPassword] = useState(false);
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

const { login } = useAuth();
const navigate = useNavigate();
const location = useLocation();

// إذا في صفحة مُحددة للانتقال إليها، وإلا حسب الدور
const from = location.state?.from?.pathname;

// دالة تحديد الصفحة حسب الدور
const getDefaultRouteByRole = (userRole) => {
  console.log(userRole);
  
  switch (userRole) {
    case 'admin':
      return '/admin/dashboard'; // أو '/admin/pharmacies' لو عايز يروح مباشرة لإدارة الصيدليات
    case 'pharmacy':
      return '/pharmacy/dashboard'; // أو '/products' لو عايز يروح مباشرة للمنتجات
    case 'customer':
      return '/'; // الصفحة الرئيسية للبحث والتسوق
    default:
      return '/';
  }
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  const result = await login(formData);
  // console.log(result);
  
  if (result.success) {
    // إذا في صفحة محددة للانتقال إليها
    if (from) {
      navigate(from, { replace: true });
    } else {
      // انتقال حسب الدور
      const userRole = result.data?.user?.role; // تأكد من المسار الصحيح للدور
      const defaultRoute = getDefaultRouteByRole(userRole);
      navigate(defaultRoute, { replace: true });
    }
  } else {
    setError(result.error);
  }
  
  setLoading(false);
};

// === أو لو عايز تخلي كل دور له صفحة مختلفة تماماً ===

const handleSubmitAlternative = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);
  
  const result = await login(formData);
  
  // console.log(result);
  if (result.success) {
    // console.log(result);
    const userRole = result.user?.role; // أو result.user.role حسب structure الاستجابة
    
    // انتقال مُخصص لكل دور
    switch (userRole) {
      case 'admin':
        navigate('/admin/dashboard');
        break;
      case 'pharmacy':
        navigate('/pharmacy/dashboard', { replace: true }); // أو '/products'
        break;
      case 'customer':
        navigate(from || '/', { replace: true }); // الزبائن يرجعوا للصفحة اللي كانوا فيها أو الرئيسية
        break;
      default:
        navigate('/', { replace: true });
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
            تسجيل الدخول
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            أو{' '}
            <Link
              to="/register"
              className="font-medium text-navy-600 hover:text-navy-500"
            >
              إنشاء حساب جديد
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmitAlternative}>
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <FiAlertCircle className="h-5 w-5 text-red-400 ml-2" />
                <div className="text-sm text-red-700">{error}</div>
              </div>
            </div>
          )}

          <div className="rounded-md shadow-sm -space-y-px">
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
                className="appearance-none rounded-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
                placeholder="البريد الإلكتروني"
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
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none rounded-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-navy-500 focus:border-navy-500 focus:z-10 sm:text-sm"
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
          </div>

          {/* Remember me and Forgot password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded ml-2"
              />
              <label htmlFor="remember-me" className="block text-sm text-gray-900">
                تذكرني
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-navy-600 hover:text-navy-500">
                نسيت كلمة المرور؟
              </a>
            </div>
          </div>

          {/* Submit button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-navy-600 hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </button>
          </div>

          {/* Demo accounts */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">حسابات تجريبية:</h4>
            <div className="text-xs text-gray-600 space-y-1">
              <div>مدير: admin@pharmacy-platform.com / admin123</div>
              <div>صيدلية: pharmacy@example.com / password</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;