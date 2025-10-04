import React, { useState, useEffect } from 'react';
import { pharmaciesAPI } from '../../utils/api';
import { FiCheck, FiX, FiEye, FiClock } from 'react-icons/fi';

const PendingPharmacies = () => {
  const [pharmacies, setPharmacies] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    fetchPendingPharmacies();
  }, []);

  const fetchPendingPharmacies = async () => {
    try {
      const response = await pharmaciesAPI.getPending();
      // console.log(response.data);
      
      setPharmacies(response.data.pharmacies);
    } catch (error) {
      console.error('Error fetching pending pharmacies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (pharmacyId) => {
    try {
      await pharmaciesAPI.approve(pharmacyId);
      setPharmacies(pharmacies.filter(p => p.id !== pharmacyId));
      alert('تم الموافقة على الصيدلية بنجاح');
    } catch (error) {
      console.error('Error approving pharmacy:', error);
      alert('حدث خطأ أثناء الموافقة على الصيدلية');
    }
  };

  const handleReject = async (pharmacyId) => {
    if (!rejectReason.trim()) {
      alert('يرجى إدخال سبب الرفض');
      return;
    }

    try {
      await pharmaciesAPI.reject(pharmacyId, rejectReason);
      setPharmacies(pharmacies.filter(p => p.id !== pharmacyId));
      setSelectedPharmacy(null);
      setRejectReason('');
      alert('تم رفض الصيدلية بنجاح');
    } catch (error) {
      console.error('Error rejecting pharmacy:', error);
      alert('حدث خطأ أثناء رفض الصيدلية');
    }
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
          <h1 className="text-2xl font-bold text-gray-900">الصيدليات المعلقة</h1>
          <p className="text-gray-600">مراجعة طلبات تسجيل الصيدليات الجديدة</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
          <div className="flex items-center text-amber-800">
            <FiClock className="ml-2" />
            <span>هناك {pharmacies?.length || 0} صيدلية تنتظر المراجعة</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الصيدلية
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المالك
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الهاتف
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المدينة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تاريخ التسجيل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pharmacies?.map((pharmacy) => (
                <tr key={pharmacy.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-navy-100 rounded-lg flex items-center justify-center">
                        <span className="text-navy-600 font-bold">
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
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {pharmacy.ownerName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {pharmacy.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {pharmacy.city}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(pharmacy.createdAt).toLocaleDateString('ar-SA')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button
                        onClick={() => setSelectedPharmacy(pharmacy)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                      >
                        <FiEye size={18} />
                      </button>
                      <button
                        onClick={() => handleApprove(pharmacy.id)}
                        className="text-green-600 hover:text-green-900 p-1"
                      >
                        <FiCheck size={18} />
                      </button>
                      <button
                        onClick={() => setSelectedPharmacy(pharmacy)}
                        className="text-red-600 hover:text-red-900 p-1"
                      >
                        <FiX size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pharmacies?.length === 0 && (
          <div className="text-center py-12">
            <FiClock className="mx-auto text-gray-400 text-4xl mb-4" />
            <p className="text-gray-500">لا توجد صيدليات معلقة للمراجعة</p>
          </div>
        )}
      </div>

      {/* Modal للرفض */}
      {selectedPharmacy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              رفض طلب التسجيل
            </h3>
            <p className="text-gray-600 mb-4">
              صيدلية: <strong>{selectedPharmacy.name}</strong>
            </p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="أدخل سبب الرفض..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent"
              rows="4"
            />
            <div className="flex justify-end space-x-3 space-x-reverse mt-4">
              <button
                onClick={() => {
                  setSelectedPharmacy(null);
                  setRejectReason('');
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                إلغاء
              </button>
              <button
                onClick={() => handleReject(selectedPharmacy.id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                تأكيد الرفض
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingPharmacies;