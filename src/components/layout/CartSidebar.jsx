import React,{useState,useEffect} from "react";
import SearchService from '../../utils/SearchService';
import { Link } from "react-router-dom";
import { FiShoppingCart} from 'react-icons/fi';




const CartSidebar = ({ cart, onClose, onUpdateQuantity, onRemoveItem, onCheckout, isAuthenticated }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      {/* Sidebar */}
      <div className="absolute left-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-medium">سلة التسوق</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              ✕
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <FiShoppingCart className="mx-auto text-gray-400 text-4xl mb-4" />
                <p className="text-gray-500">سلة التسوق فارغة</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center space-x-3 space-x-reverse border-b pb-4">
                    <img 
                      src={item.image || '/api/placeholder/80/80'} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-navy-600 font-bold">{item.price} ج.س</p>
                      <div className="flex items-center space-x-2 space-x-reverse mt-1">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium">المجموع:</span>
                <span className="text-lg font-bold text-navy-600">
                  {cart.reduce((total, item) => total + (item.price * item.quantity), 0)} ج.س
                </span>
              </div>
              
              {isAuthenticated ? (
                <button
                  onClick={onCheckout}
                  className="w-full bg-teal-500 text-white py-3 rounded-lg font-medium hover:bg-teal-600"
                >
                  إتمام الطلب
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-gray-600 text-center">يجب تسجيل الدخول لإكمال الطلب</p>
                  <a
                    href="/login"
                    className="block w-full bg-navy-600 text-white py-3 rounded-lg font-medium text-center hover:bg-navy-700"
                  >
                    تسجيل الدخول
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;