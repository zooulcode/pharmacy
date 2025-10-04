// App.jsx (تعديل على الكود الأصلي بس)
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

// صفحات المستخدم
import Home from './pages/Home/Home';
import Checkout from './pages/Checkout/Checkout';
import OrderSuccess from './pages/Checkout/OrderSuccess';

// صفحات المصادقة
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Unauthorized from './pages/Unauthorized';

// صفحات لوحة التحكم (الموجودة أصلاً)
import Dashboard from './pages/Dashboard/AdminDashboard';
import Pharmacy from './pages/Dashboard/PharmacyDashboard';
import PharmaciesList from './pages/Pharmacies/PharmaciesList';
import PendingPharmacies from './pages/Pharmacies/PendingPharmacies';
import ProductsManagement from './pages/Products/ProductsManagement';
import OrdersManagement from './pages/Orders/OrdersManagement';
import SystemSettings from './pages/Settings/SystemSettings';
import CategoriesManagement from './pages/Categories/CategoriesManagement';
import Reports from './pages/Reports/Reports';
import Finance from './pages/Finance/Finance';

import UsersManagement from './pages/Users/UsersManagement';
import AddUser from './pages/Users/AddUser';
import AddPharmacy from './pages/Pharmacies/AddPharmacy';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* الصفحة الرئيسية - متاحة للكل (بحث للجميع) */}
          <Route path="/" element={<Home />} />

          {/* صفحات المصادقة */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* صفحات الطلبات - للزبائن */}
          <Route path="/checkout" element={
            <ProtectedRoute requiredRole="customer">
              <Checkout />
            </ProtectedRoute>
          } />
          <Route path="/order-success" element={
            <ProtectedRoute requiredRole="customer">
              <OrderSuccess />
            </ProtectedRoute>
          } />

          {/* لوحة التحكم - للأدمن والصيدليات */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRoles={["admin"]}>
              <DashboardLayout/>
            </ProtectedRoute>
          } >
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductsManagement />} />
            <Route path="orders" element={<OrdersManagement />} />
            <Route path="pharmacies" element={<PharmaciesList />} />
            <Route path="pharmacies/pending" element={<PendingPharmacies />} />
            <Route path="categories" element={<CategoriesManagement />} />
            <Route path="reports" element={<Reports />} />
            <Route path="finance" element={<Finance />} />
            <Route path="settings" element={<SystemSettings />} />
            <Route path="users" element={<UsersManagement />} />
            <Route path="users/add-user" element={<AddUser />} />
            <Route path="pharmacies/new" element={<AddPharmacy />} />
          </Route>
          
          <Route path="/pharmacy/dashboard" element={
            <ProtectedRoute requiredRoles={["pharmacy"]}>
              <DashboardLayout/>
            </ProtectedRoute>
          } >
            <Route index element={<Pharmacy />} />
          </Route>

          {/* صفحات الأدمن فقط */}
          

          <Route path="/admin/categories" element={
            <ProtectedRoute requiredRole="admin">
              <DashboardLayout>
                <CategoriesManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/orders" element={
            <ProtectedRoute requiredRoles={["admin", "pharmacy"]}>
              <DashboardLayout>
                <OrdersManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          

          {/* إعادة التوجيه */}
          <Route path="/admin" element={<Navigate to="/dashboard" replace />} />

          {/* Redirect to home by default */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;