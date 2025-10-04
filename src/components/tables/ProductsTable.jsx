import React, { useState } from 'react';
import { FiEdit, FiTrash2, FiPackage, FiAlertTriangle, FiEye } from 'react-icons/fi';

const ProductsTable = ({ products = [], onEdit, onDelete, onView }) => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // بيانات نموذجية
  const defaultProducts = [
    {
      id: 1,
      name: 'بانادول اكسترا',
      genericName: 'باراسيتامول',
      price: 75,
      stockQuantity: 45,
      expiryDate: '2024-12-01',
      pharmacy: { name: 'صيدلية النور' },
      requiresPrescription: false
    },
    {
      id: 2,
      name: 'فيتامين سي 1000 مجم',
      genericName: 'حمض الأسكوربيك',
      price: 120,
      stockQuantity: 8,
      expiryDate: '2024-08-15',
      pharmacy: { name: 'صيدلية الشفاء' },
      requiresPrescription: false
    }
  ];

  const data = products.length > 0 ? products : defaultProducts;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    if (sortField === 'pharmacy') {
      aValue = a.pharmacy?.name;
      bValue = b.pharmacy?.name;
    }
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const getStockStatus = (quantity) => {
    if (quantity === 0) return { color: 'bg-red-100 text-red-800', label: 'نفذ المخزون' };
    if (quantity <= 10) return { color: 'bg-amber-100 text-amber-800', label: 'مخزون منخفض' };
    return { color: 'bg-green-100 text-green-800', label: 'متوفر' };
  };

  const isExpiring = (expiryDate) => {
    return new Date(expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('name')}
              >
                المنتج {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                السعر
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                المخزون
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                انتهاء الصلاحية
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الصيدلية
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentItems.map((product) => {
              const stockStatus = getStockStatus(product.stockQuantity);
              const expiring = isExpiring(product.expiryDate);
              
              return (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-navy-100 rounded-lg flex items-center justify-center">
                        <FiPackage className="text-navy-600" />
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {product.name}
                          {product.requiresPrescription && (
                            <span className="mr-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">وصفة</span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">
                          {product.genericName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.price} ج.س
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stockStatus.color}`}>
                      {stockStatus.label} ({product.stockQuantity})
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(product.expiryDate).toLocaleDateString('ar-SA')}
                    </div>
                    {expiring && (
                      <div className="flex items-center text-red-600 text-xs mt-1">
                        <FiAlertTriangle className="ml-1" size={12} />
                        ينتهي قريباً
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.pharmacy?.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button
                        onClick={() => onView && onView(product)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="عرض التفاصيل"
                      >
                        <FiEye size={16} />
                      </button>
                      <button
                        onClick={() => onEdit && onEdit(product)}
                        className="text-green-600 hover:text-green-900 p-1"
                        title="تعديل"
                      >
                        <FiEdit size={16} />
                      </button>
                      <button
                        onClick={() => onDelete && onDelete(product.id)}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="حذف"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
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
                الصفحة <span className="font-medium">{currentPage}</span> من <span className="font-medium">{totalPages}</span>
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

export default ProductsTable;