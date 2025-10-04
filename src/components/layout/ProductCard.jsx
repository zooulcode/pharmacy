import React, { useState } from "react";
import {FiHeart} from 'react-icons/fi';


const ProductCard = ({ product, onAddToCart }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        <img 
          src={product.image || '/api/placeholder/300/200'} 
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-2 left-2 p-2 bg-white rounded-full shadow"
        >
          <FiHeart 
            size={20} 
            className={isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-400'} 
          />
        </button>
        {product.requiresPrescription && (
          <span className="absolute top-2 right-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            يحتاج وصفة طبية
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{product.genericName}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-navy-600">{product.price} ج.س</span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            product.stockQuantity > 10 
              ? 'bg-green-100 text-green-800' 
              : product.stockQuantity > 0 
                ? 'bg-amber-100 text-amber-800'
                : 'bg-red-100 text-red-800'
          }`}>
            {product.stockQuantity > 10 ? 'متوفر' : product.stockQuantity > 0 ? 'مخزون محدود' : 'غير متوفر'}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{product.pharmacy?.name}</span>
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stockQuantity === 0}
            className="bg-navy-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-navy-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            إضافة إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
};


export default ProductCard;