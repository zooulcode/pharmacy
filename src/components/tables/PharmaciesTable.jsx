import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiEdit, FiToggleLeft, FiToggleRight, FiEye } from 'react-icons/fi';

const PharmaciesTable = ({ pharmacies = [], onEdit, onToggleStatus, onView }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // بيانات نموذجية
  const defaultPharmacies = [
    {
      id: 1,
      name: 'صيدلية النور',
      licenseNumber: 'PH-12345',
      ownerName: 'أحمد محمد',
      phone: '0912345678',
      city: 'الخرطوم',
      status: 'active',
      productsCount: 156,
      totalSales: 125000,
      address: 'شارع الجمهورية'
    },
    {
      id: 2,
      name: 'صيدلية الشفاء',
      licenseNumber: 'PH-12346',
      ownerName: 'فاطمة علي',
      phone: '0912345679',
      city: 'أم درمان',
      status: 'pending',
      productsCount: 89,
      totalSales: 89000,
      address: 'شارع النيل'
    }
  ];

  const data = pharmacies.length > 0 ? pharmacies : defaultPharmacies;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(data.length / itemsPerPage);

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

  return (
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
                الإحصائيات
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
            {currentItems.map((pharmacy) => (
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
                        مسجل في: {new Date(pharmacy.createdAt || new Date()).toLocaleDateString('ar-SA')}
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
                    <div className="flex items-center mb-1">
                      <span className="text-gray-600">{pharmacy.ownerName}</span>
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
                    <div className="text-green-600">المبيعات: {(pharmacy.totalSales || 0).toLocaleString()} ج.س</div>
                    <div className="text-blue-600">التقييم: {pharmacy.rating || '4.5'}/5</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    {getStatusBadge(pharmacy.status)}
                    <button
                      onClick={() => onToggleStatus && onToggleStatus(pharmacy.id, pharmacy.status)}
                      className={`p-1 rounded-full ${
                        pharmacy.status === 'active' ? 'text-green-600' : 'text-gray-400'
                      }`}
                      title={pharmacy.status === 'active' ? 'تعطيل' : 'تفعيل'}
                    >
                      {pharmacy.status === 'active' ? <FiToggleRight size={20} /> : <FiToggleLeft size={20} />}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <button
                      onClick={() => onView && onView(pharmacy)}
                      className="text-blue-600 hover:text-blue-900 p-1"
                      title="عرض التفاصيل"
                    >
                      <FiEye size={16} />
                    </button>
                    <button
                      onClick={() => onEdit && onEdit(pharmacy)}
                      className="text-green-600 hover:text-green-900 p-1"
                      title="تعديل"
                    >
                      <FiEdit size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* الترقيم */}
      {totalPages > 1 && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
          <div className="flex justify-between flex-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              السابق
            </button>
            <div className="flex items-center">
              <span className="text-sm text-gray-700">
                عرض {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, data.length)} من {data.length}
              </span>
            </div>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              التالي
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PharmaciesTable;