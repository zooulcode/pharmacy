import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiPackage,
  FiShoppingCart,
  FiUsers,
  FiSettings,
  FiBarChart2,
  FiFileText,
  FiDollarSign,
  FiUser,
  FiList
} from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose, role }) => {
  const location = useLocation();

  // components/layout/Sidebar.jsx (تحديث)
  const adminMenuItems = [
    { path: '/admin/dashboard', label: 'لوحة التحكم', icon: FiHome },
    { path: 'pharmacies/pending', label: 'الصيدليات المعلقة', icon: FiUsers },
    { path: 'pharmacies', label: 'جميع الصيدليات', icon: FiUsers },
    { path: 'users', label: 'إدارة المستخدمين', icon: FiUsers },
    { path: 'products', label: 'إدارة المنتجات', icon: FiPackage },
    { path: 'orders', label: 'إدارة الطلبات', icon: FiShoppingCart },
    { path: 'categories', label: 'الفئات', icon: FiList },
    { path: 'reports', label: 'التقارير', icon: FiBarChart2 },
    { path: 'finance', label: 'الإدارة المالية', icon: FiDollarSign },
    { path: 'settings', label: 'الإعدادات', icon: FiSettings },
  ];

  const pharmacyMenuItems = [
    { path: '/pharmacy/dashboard', label: 'نظرة عامة', icon: FiHome },
    { path: '/pharmacy/products', label: 'إدارة المنتجات', icon: FiPackage },
    { path: '/pharmacy/orders', label: 'إدارة الطلبات', icon: FiShoppingCart },
    { path: '/pharmacy/profile', label: 'بيانات الصيدلية', icon: FiUser },
    { path: '/pharmacy/reports', label: 'التقارير', icon: FiBarChart2 },
    { path: '/pharmacy/settings', label: 'الإعدادات', icon: FiSettings },
  ];

  const menuItems = role === 'admin' ? adminMenuItems : pharmacyMenuItems;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 right-0 z-30 w-64 bg-navy-800 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0 lg:static lg:inset-0
      `}>
        <div className="flex items-center justify-center h-16 bg-navy-900">
          <h1 className="text-white text-xl font-bold">صيدليتي</h1>
        </div>

        <nav className="mt-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200
                  ${isActive
                    ? 'text-white bg-navy-700 border-r-4 border-teal-400'
                    : 'text-navy-200 hover:text-white hover:bg-navy-700'
                  }
                `}
                onClick={onClose}
              >
                <Icon className="ml-3" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;