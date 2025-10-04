// pages/Users/UsersManagement.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../utils/api';
import { FiPlus, FiSearch, FiEdit, FiTrash2, FiUser, FiMail, FiPhone, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const UsersManagement = () => {
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getUsers({
        search: searchTerm,
        role: filterRole !== 'all' ? filterRole : undefined,
        status: filterStatus !== 'all' ? filterStatus : undefined
      });
    //   console.log(response.data);
      
      setUsers(response.data.data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      // بيانات تجريبية للتطوير
      setUsers([
        {
          id: 1,
          name: 'أحمد محمد',
          email: 'ahmed@example.com',
          phone: '0912345678',
          role: 'customer',
          status: 'active',
          createdAt: '2024-01-15',
          lastLogin: '2024-01-20'
        },
        {
          id: 2,
          name: 'فاطمة علي',
          email: 'fatima@example.com',
          phone: '0912345679',
          role: 'pharmacy_owner',
          status: 'active',
          createdAt: '2024-01-10',
          lastLogin: '2024-01-19'
        },
        {
          id: 3,
          name: 'محمد حسن',
          email: 'mohamed@example.com',
          phone: '0912345680',
          role: 'admin',
          status: 'active',
          createdAt: '2024-01-05',
          lastLogin: '2024-01-20'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleStatusToggle = async (userId, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
      await adminAPI.updateUser(userId, { status: newStatus });
      fetchUsers(); // Refresh the list
      alert(`تم ${newStatus === 'active' ? 'تفعيل' : 'تعطيل'} المستخدم بنجاح`);
    } catch (error) {
      console.error('Error updating user status:', error);
      alert('حدث خطأ أثناء تحديث حالة المستخدم');
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      try {
        await adminAPI.deleteUser(userId);
        fetchUsers();
        alert('تم حذف المستخدم بنجاح');
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('حدث خطأ أثناء حذف المستخدم');
      }
    }
  };

  const getRoleBadge = (role) => {
    const roleConfig = {
      customer: { color: 'bg-blue-100 text-blue-800', label: 'عميل' },
      pharmacy_owner: { color: 'bg-green-100 text-green-800', label: 'صاحب صيدلية' },
      admin: { color: 'bg-purple-100 text-purple-800', label: 'مدير' }
    };
    
    const config = roleConfig[role] || roleConfig.customer;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-green-100 text-green-800', label: 'نشط' },
      suspended: { color: 'bg-red-100 text-red-800', label: 'موقوف' },
      pending: { color: 'bg-amber-100 text-amber-800', label: 'معلق' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة المستخدمين</h1>
          <p className="text-gray-600">إدارة حسابات المستخدمين في المنصة</p>
        </div>
        <Link
          to="add-user"
          className="flex items-center px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
        >
          <FiPlus className="ml-2" />
          إضافة مستخدم جديد
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <form onSubmit={handleSearch} className="relative">
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث بالاسم أو البريد الإلكتروني..."
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500"
              />
            </form>
          </div>
          
          <div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500"
            >
              <option value="all">جميع الصلاحيات</option>
              <option value="customer">عملاء</option>
              <option value="pharmacy_owner">أصحاب صيدليات</option>
              <option value="admin">مديرون</option>
            </select>
          </div>
          
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500"
            >
              <option value="all">جميع الحالات</option>
              <option value="active">نشط</option>
              <option value="suspended">موقوف</option>
              <option value="pending">معلق</option>
            </select>
          </div>
        </div>
        
        <div className="flex justify-end mt-4">
          <button
            onClick={fetchUsers}
            className="px-6 py-2 bg-navy-600 text-white rounded-lg hover:bg-navy-700"
          >
            تطبيق الفلتر
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المستخدم
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  معلومات التواصل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الصلاحية
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  آخر دخول
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-navy-100 rounded-full flex items-center justify-center">
                        <FiUser className="text-navy-600" />
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          مسجل في: {new Date(user.createdAt).toLocaleDateString('ar-SA')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center mb-1">
                        <FiMail className="ml-2 text-gray-400" size={14} />
                        {user.email}
                      </div>
                      <div className="flex items-center">
                        <FiPhone className="ml-2 text-gray-400" size={14} />
                        {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      {getStatusBadge(user.status)}
                      <button
                        onClick={() => handleStatusToggle(user.id, user.status)}
                        className={`p-1 rounded-full ${
                          user.status === 'active' ? 'text-green-600' : 'text-gray-400'
                        }`}
                        title={user.status === 'active' ? 'تعطيل' : 'تفعيل'}
                      >
                        {user.status === 'active' ? <FiToggleRight size={20} /> : <FiToggleLeft size={20} />}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('ar-SA') : 'لم يدخل بعد'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Link
                        to={`/admin/users/edit/${user.id}`}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="تعديل"
                      >
                        <FiEdit size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="حذف"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && (
          <div className="text-center py-12">
            <FiUser className="mx-auto text-gray-400 text-4xl mb-4" />
            <p className="text-gray-500">لا توجد مستخدمين</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersManagement;