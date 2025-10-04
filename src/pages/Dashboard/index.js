import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import AdminDashboard from './AdminDashboard';
import PharmacyDashboard from './PharmacyDashboard';
import CustomerDashboard from './CustomerDashboard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const userRole = user?.role;

  switch (userRole) {
    case 'admin':
      return <AdminDashboard />;
    case 'pharmacy':
      return <PharmacyDashboard />;
    case 'customer':
      return <CustomerDashboard />;
    default:
      return (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500">غير مصرح بالوصول</p>
        </div>
      );
  }
};

export default Dashboard;