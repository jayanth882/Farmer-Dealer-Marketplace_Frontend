import React, { useState } from 'react';
import { Package, DollarSign, Hash, Clock, FileText, Tag } from 'lucide-react';

interface ProductFormProps {
  onSubmit: (productData: any) => void;
}

export default function ProductForm({ onSubmit }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    basePrice: '',
    quantity: '',
    unit: '',
    auctionDuration: '',
    imageUrl: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const auctionEndTime = new Date();
    auctionEndTime.setHours(auctionEndTime.getHours() + parseInt(formData.auctionDuration));

    onSubmit({
      ...formData,
      basePrice: parseFloat(formData.basePrice),
      quantity: parseFloat(formData.quantity),
      auctionEndTime,
      status: 'active',
      bids: [],
      createdAt: new Date()
    });

    // Reset form
    setFormData({
      name: '',
      description: '',
      category: '',
      basePrice: '',
      quantity: '',
      unit: '',
      auctionDuration: '',
      imageUrl: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg'
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-green-200/50 overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-6">
        <h2 className="text-2xl font-bold text-white">Add New Product</h2>
        <p className="text-green-100 mt-1">List your produce for auction</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative">
            <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
            <input
              type="text"
              name="name"
              placeholder="Product Name (e.g., Fresh Tomatoes)"
              value={formData.name}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <div className="relative">
            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none"
              required
            >
              <option value="">Select Category</option>
              <option value="vegetables">Vegetables</option>
              <option value="fruits">Fruits</option>
              <option value="grains">Grains</option>
              <option value="dairy">Dairy</option>
              <option value="organic">Organic</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <FileText className="absolute left-3 top-3 text-green-500" size={20} />
          <textarea
            name="description"
            placeholder="Product description, quality details, farming methods..."
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-none"
            required
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
            <input
              type="number"
              name="basePrice"
              placeholder="Starting Price (₹)"
              value={formData.basePrice}
              onChange={handleChange}
              min="1"
              step="0.01"
              className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <div className="relative">
            <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="1"
              step="0.1"
              className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <select
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none"
            required
          >
            <option value="">Select Unit</option>
            <option value="kg">Kilograms (kg)</option>
            <option value="quintal">Quintal</option>
            <option value="ton">Ton</option>
            <option value="pieces">Pieces</option>
            <option value="dozen">Dozen</option>
            <option value="liters">Liters</option>
          </select>
        </div>

        <div className="relative">
          <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
          <select
            name="auctionDuration"
            value={formData.auctionDuration}
            onChange={handleChange}
            className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none"
            required
          >
            <option value="">Auction Duration</option>
            <option value="1">1 Hour</option>
            <option value="6">6 Hours</option>
            <option value="12">12 Hours</option>
            <option value="24">24 Hours</option>
            <option value="48">48 Hours</option>
            <option value="72">72 Hours</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          <Package size={20} />
          <span>List Product for Auction</span>
        </button>
      </form>
    </div>
  );
}