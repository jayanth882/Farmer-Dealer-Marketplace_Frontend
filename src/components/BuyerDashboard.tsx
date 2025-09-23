import React, { useState } from 'react';
import { Search, Filter, ShoppingCart, Eye } from 'lucide-react';
import ProductCard from './ProductCard';
import { useProducts } from '../context/ProductContext';

export default function BuyerDashboard() {
  const [selectedTab, setSelectedTab] = useState<'browse' | 'mybids'>('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { products } = useProducts();

  const activeProducts = products.filter(p => p.status === 'active');
  const filteredProducts = activeProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const myBids = products.filter(p => p.bids?.some(bid => bid.buyerId === 'current-buyer'));

  const categories = ['all', 'vegetables', 'fruits', 'grains', 'dairy', 'organic'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-green-200/50 mb-8">
          <div className="flex">
            <button
              onClick={() => setSelectedTab('browse')}
              className={`flex-1 px-6 py-4 text-center font-semibold rounded-l-2xl transition-all duration-200 ${
                selectedTab === 'browse'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <Eye className="inline-block mr-2" size={20} />
              Browse Products ({activeProducts.length})
            </button>
            <button
              onClick={() => setSelectedTab('mybids')}
              className={`flex-1 px-6 py-4 text-center font-semibold rounded-r-2xl transition-all duration-200 ${
                selectedTab === 'mybids'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <ShoppingCart className="inline-block mr-2" size={20} />
              My Bids ({myBids.length})
            </button>
          </div>
        </div>

        {selectedTab === 'browse' && (
          <>
            {/* Search and Filter */}
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-green-200/50 mb-8">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="pl-12 pr-8 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none min-w-[180px]"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} userType="buyer" />
              ))}
              {filteredProducts.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <ShoppingCart className="h-16 w-16 text-green-300 mx-auto mb-4" />
                  <p className="text-xl text-green-600">No products found</p>
                  <p className="text-green-500 mt-2">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </>
        )}

        {selectedTab === 'mybids' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myBids.map(product => (
              <ProductCard key={product.id} product={product} userType="buyer" showBidInfo />
            ))}
            {myBids.length === 0 && (
              <div className="col-span-full text-center py-12">
                <ShoppingCart className="h-16 w-16 text-green-300 mx-auto mb-4" />
                <p className="text-xl text-green-600">No bids placed yet</p>
                <p className="text-green-500 mt-2">Start bidding on products to see them here</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}