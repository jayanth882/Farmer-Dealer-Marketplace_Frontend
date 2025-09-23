import React, { useState } from 'react';
import { Plus, Package, TrendingUp, Clock, Eye } from 'lucide-react';
import ProductForm from './ProductForm';
import ProductCard from './ProductCard';
import { useProducts } from '../context/ProductContext';

export default function FarmerDashboard() {
  const [showProductForm, setShowProductForm] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'active' | 'completed' | 'add'>('active');
  const { products, addProduct } = useProducts();

  const farmerProducts = products.filter(p => p.farmerId === 'current-farmer');
  const activeProducts = farmerProducts.filter(p => p.status === 'active');
  const completedProducts = farmerProducts.filter(p => p.status === 'completed');

  const totalRevenue = completedProducts.reduce((sum, product) => sum + (product.currentBid || product.basePrice), 0);
  const activeAuctions = activeProducts.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-green-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Total Revenue</p>
                <p className="text-3xl font-bold text-green-800">₹{totalRevenue.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-emerald-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-600 text-sm font-medium">Active Auctions</p>
                <p className="text-3xl font-bold text-emerald-800">{activeAuctions}</p>
              </div>
              <Clock className="h-8 w-8 text-emerald-600" />
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-teal-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-teal-600 text-sm font-medium">Total Products</p>
                <p className="text-3xl font-bold text-teal-800">{farmerProducts.length}</p>
              </div>
              <Package className="h-8 w-8 text-teal-600" />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-green-200/50 mb-8">
          <div className="flex">
            <button
              onClick={() => setSelectedTab('active')}
              className={`flex-1 px-6 py-4 text-center font-semibold rounded-l-2xl transition-all duration-200 ${
                selectedTab === 'active'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'text-green-700 hover:bg-green-50'
              }`}
            >
              <Eye className="inline-block mr-2" size={20} />
              Active Auctions ({activeProducts.length})
            </button>
            <button
              onClick={() => setSelectedTab('completed')}
              className={`flex-1 px-6 py-4 text-center font-semibold transition-all duration-200 ${
                selectedTab === 'completed'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'text-green-700 hover:bg-green-50'
              }`}
            >
              <Package className="inline-block mr-2" size={20} />
              Completed Sales ({completedProducts.length})
            </button>
            <button
              onClick={() => setSelectedTab('add')}
              className={`flex-1 px-6 py-4 text-center font-semibold rounded-r-2xl transition-all duration-200 ${
                selectedTab === 'add'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'text-green-700 hover:bg-green-50'
              }`}
            >
              <Plus className="inline-block mr-2" size={20} />
              Add Product
            </button>
          </div>
        </div>

        {/* Content */}
        {selectedTab === 'add' ? (
          <ProductForm onSubmit={(productData) => {
            addProduct({
              ...productData,
              farmerId: 'current-farmer',
              farmerName: 'John Doe'
            });
            setSelectedTab('active');
          }} />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(selectedTab === 'active' ? activeProducts : completedProducts).map(product => (
              <ProductCard key={product.id} product={product} userType="farmer" />
            ))}
            {(selectedTab === 'active' ? activeProducts : completedProducts).length === 0 && (
              <div className="col-span-full text-center py-12">
                <Package className="h-16 w-16 text-green-300 mx-auto mb-4" />
                <p className="text-xl text-green-600">
                  {selectedTab === 'active' ? 'No active auctions' : 'No completed sales yet'}
                </p>
                <p className="text-green-500 mt-2">
                  {selectedTab === 'active' ? 'Add your first product to get started!' : 'Start selling to see your completed sales here.'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}