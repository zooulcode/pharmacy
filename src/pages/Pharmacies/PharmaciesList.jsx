import React, { useState, useEffect } from 'react';
import { pharmaciesAPI } from '../../utils/api';
import { FiSearch, FiFilter, FiEdit, FiToggleLeft, FiToggleRight, FiMapPin, FiPhone, FiUserPlus } from 'react-icons/fi';

const PharmaciesList = () => {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPharmacies();
  }, [currentPage, filterStatus]);

  const fetchPharmacies = async () => {
    try {
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm,
        status: filterStatus !== 'all' ? filterStatus : undefined
      };

      const response = await pharmaciesAPI.getAll(params);
      setPharmacies(response.data.pharmacies);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching pharmacies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchPharmacies();
  };

  const handleStatusToggle = async (pharmacyId, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
      await pharmaciesAPI.update(pharmacyId, { status: newStatus });
      fetchPharmacies(); // Refresh the list
    } catch (error) {
      console.error('Error updating pharmacy status:', error);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-green-100 text-green-800', label: 'نشط' },
      pending: { color: 'bg-amber-100 text-amber-800', label: 'معلق' },
      suspended: { color: 'bg-red-100 text-red-800', label: 'موقوف' },
      rejected: { color: 'bg-gray-100 text-gray-800', label: 'مرفوض' }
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
          <h1 className="text-2xl font-bold text-gray-900">جميع الصيدليات</h1>
          <p className="text-gray-600">إدارة الصيدليات المسجلة في المنصة</p>
        </div>
        <Link
          to="/add-pharmacy"
          className="flex items-center px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
        >
          <FiPlus className="ml-2" />
          إضافة صيدلية جديدة
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث بالاسم أو المدينة أو الهاتف..."
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
              />
            </div>
          </form>

          <div className="flex items-center space-x-4 space-x-reverse">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-navy-500"
            >
              <option value="all">جميع الحالات</option>
              <option value="active">نشط</option>
              <option value="pending">معلق</option>
              <option value="suspended">موقوف</option>
              <option value="rejected">مرفوض</option>
            </select>

            <button
              onClick={fetchPharmacies}
              className="flex items-center px-4 py-2 bg-navy-600 text-white rounded-lg hover:bg-navy-700"
            >
              <FiFilter className="ml-2" />
              تطبيق الفلتر
            </button>
          </div>
        </div>
      </div>

      {/* Pharmacies Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الصيدلية
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  معلومات التواصل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المنتجات
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pharmacies.map((pharmacy) => (
                <tr key={pharmacy.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12 bg-navy-100 rounded-lg flex items-center justify-center">
                        <span className="text-navy-600 font-bold text-lg">
                          {pharmacy.name.charAt(0)}
                        </span>
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {pharmacy.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {pharmacy.licenseNumber}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          مسجل في: {new Date(pharmacy.createdAt).toLocaleDateString('ar-SA')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center mb-1">
                        <FiPhone className="ml-2 text-gray-400" size={14} />
                        {pharmacy.phone}
                      </div>
                      <div className="flex items-center">
                        <FiMapPin className="ml-2 text-gray-400" size={14} />
                        <span className="text-gray-600">{pharmacy.address}, {pharmacy.city}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      <div>المنتجات: {pharmacy.productsCount || 0}</div>
                      <div className="text-green-600">مبيعات: {pharmacy.totalSales || 0}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      {getStatusBadge(pharmacy.status)}
                      <button
                        onClick={() => handleStatusToggle(pharmacy.id, pharmacy.status)}
                        className={`p-1 rounded-full ${pharmacy.status === 'active' ? 'text-green-600' : 'text-gray-400'
                          }`}
                      >
                        {pharmacy.status === 'active' ? <FiToggleRight size={20} /> : <FiToggleLeft size={20} />}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-900 p-1">
                        <FiEdit size={16} />
                      </button>
                      <button className="text-navy-600 hover:text-navy-900 p-1">
                        عرض التفاصيل
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex justify-between flex-1 sm:hidden">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              السابق
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              التالي
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                عرض <span className="font-medium">{(currentPage - 1) * 10 + 1}</span> إلى{' '}
                <span className="font-medium">{Math.min(currentPage * 10, pharmacies.length)}</span> من{' '}
                <span className="font-medium">{pharmacies.length}</span> نتائج
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${currentPage === page
                      ? 'z-10 bg-navy-50 border-navy-500 text-navy-600'
                      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                  >
                    {page}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmaciesList;