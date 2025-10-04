// pages/Home/Home.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { productsAPI, categoriesAPI } from '../../utils/api';
import CartSidebar from '../../components/layout/CartSidebar';
import ProductCard from '../../components/layout/ProductCard';
import SearchService from '../../utils/SearchService';
import { FiSearch, FiShoppingCart, FiMapPin, FiFilter, FiStar, FiUser  } from 'react-icons/fi';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();
  // console.log(user);
  
  

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    loadCartFromStorage();
  }, []);

  const fetchProducts = async (filters = {}) => {
    try {
      setLoading(true);
      // استخدام الـ API الجديد
      const response = await productsAPI.getAll(filters);
      // console.log(response);
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data.products || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const saveCartToStorage = (newCart) => {
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  // const handleSearch = (e) => {
  //   e.preventDefault();
  //   fetchProducts({ 
  //     search: searchTerm,
  //     category: selectedCategory 
  //   });
  // };

  const [filters, setFilters] = useState({
    query: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    inStockOnly: false,
    sortBy: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    
    // في حالة استخدام الـ mock API، نطبق الفلترة محلياً
    if (process.env.NODE_ENV === 'development') {
      const filteredProducts = SearchService.advancedSearch(products, filters);
      setProducts(filteredProducts);
    } else {
      // في production نستخدم الـ API الحقيقي
      fetchProducts(filters);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory(categoryId);
    fetchProducts({ 
      search: searchTerm,
      category: categoryId 
    });
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;

    if (existingItem) {
      newCart = cart.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(newCart);
    saveCartToStorage(newCart);
  };

  const removeFromCart = (productId) => {
    const newCart = cart.filter(item => item.id !== productId);
    setCart(newCart);
    saveCartToStorage(newCart);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    const newCart = cart.map(item =>
      item.id === productId 
        ? { ...item, quantity: newQuantity }
        : item
    );

    setCart(newCart);
    saveCartToStorage(newCart);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="bg-navy-600 text-white p-2 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-4m0 4h4" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-navy-600 mr-3">صيدليتي</h1>
            </div>

            <div className="flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ابحث عن الدواء الذي تريده..."
                  className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-navy-600"
                >
                  <FiSearch size={20} />
                </button>
              </form>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse">
              {isAuthenticated ? (
                <>
                  <button 
                    onClick={() => setShowCart(true)}
                    className="relative p-2 text-gray-600 hover:text-navy-600"
                  >
                    <FiShoppingCart size={24} />
                    {cart.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {getCartItemsCount()}
                      </span>
                    )}
                  </button>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span className="text-sm font-medium">{user?.first_name+" "+user?.last_name}</span>
                    <div className="w-8 h-8 bg-navy-100 rounded-full flex items-center justify-center">
                      <FiUser className="text-navy-600" />
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-x-3 space-x-reverse">
                  <a href="/login" className="text-gray-600 hover:text-navy-600">تسجيل الدخول</a>
                  <a href="/register" className="bg-navy-600 text-white px-4 py-2 rounded-lg hover:bg-navy-700">إنشاء حساب</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories Filter */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900">الفئات</h2>
            <button className="flex items-center text-navy-600">
              <FiFilter className="ml-1" />
              تصفية
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryFilter('')}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === '' 
                  ? 'bg-navy-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-navy-600'
              }`}
            >
              الكل
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryFilter(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  selectedCategory === category.id
                    ? 'bg-navy-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-navy-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            {searchTerm ? `نتائج البحث عن: "${searchTerm}"` : 'أدوية متوفرة'}
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow p-4 animate-pulse">
                  <div className="h-40 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}

          {products.length === 0 && !loading && (
            <div className="text-center py-12">
              <FiSearch className="mx-auto text-gray-400 text-4xl mb-4" />
              <p className="text-gray-500">لا توجد منتجات مطابقة للبحث</p>
            </div>
          )}
        </div>

        {/* Featured Pharmacies */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">الصيدليات المتعاونة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-navy-100 rounded-lg flex items-center justify-center">
                    <span className="text-navy-600 font-bold">ص</span>
                  </div>
                  <div className="mr-3">
                    <h3 className="font-medium">صيدلية النور</h3>
                    <div className="flex items-center text-amber-500">
                      <FiStar size={14} />
                      <span className="text-sm mr-1">4.8</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FiMapPin className="ml-1" size={14} />
                  <span>الخرطوم، شارع الجمهورية</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <CartSidebar
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onCheckout={() => window.location.href = '/checkout'}
          isAuthenticated={isAuthenticated}
        />
      )}
    </div>
  );
};

export default Home;