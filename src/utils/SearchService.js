// utils/SearchService.js
class SearchService {
  static searchProducts(products, query) {
    if (!query) return products;
    
    const searchTerm = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.name_ar.includes(searchTerm) ||
      product.genericName.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    );
  }

  static searchPharmacies(pharmacies, query) {
    if (!query) return pharmacies;
    
    const searchTerm = query.toLowerCase();
    return pharmacies.filter(pharmacy =>
      pharmacy.name.toLowerCase().includes(searchTerm) ||
      pharmacy.city.toLowerCase().includes(searchTerm) ||
      pharmacy.address.toLowerCase().includes(searchTerm)
    );
  }

  static filterByCategory(products, categoryId) {
    if (!categoryId) return products;
    return products.filter(product => product.categoryId === parseInt(categoryId));
  }

  static filterByPriceRange(products, minPrice, maxPrice) {
    return products.filter(product => {
      const price = product.price;
      return (!minPrice || price >= minPrice) && (!maxPrice || price <= maxPrice);
    });
  }

  static filterByAvailability(products, inStockOnly) {
    if (!inStockOnly) return products;
    return products.filter(product => product.stockQuantity > 0);
  }

  static sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch (sortBy) {
      case 'price_asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name_asc':
        return sorted.sort((a, b) => a.name_ar.localeCompare(b.name_ar));
      case 'name_desc':
        return sorted.sort((a, b) => b.name_ar.localeCompare(a.name_ar));
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      default:
        return sorted;
    }
  }

  static advancedSearch(products, filters) {
    let results = [...products];

    // تطبيق الفلترات بالترتيب
    if (filters.query) {
      results = this.searchProducts(results, filters.query);
    }

    if (filters.category) {
      results = this.filterByCategory(results, filters.category);
    }

    if (filters.minPrice || filters.maxPrice) {
      results = this.filterByPriceRange(results, filters.minPrice, filters.maxPrice);
    }

    if (filters.inStockOnly) {
      results = this.filterByAvailability(results, true);
    }

    if (filters.sortBy) {
      results = this.sortProducts(results, filters.sortBy);
    }

    return results;
  }
}

export default SearchService;