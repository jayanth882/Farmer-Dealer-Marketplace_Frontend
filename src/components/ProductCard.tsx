import React, { useState, useEffect } from 'react';
import { Clock, MapPin, TrendingUp, Gavel, User, Check } from 'lucide-react';
import BidModal from './BidModal';
import { useProducts } from '../context/ProductContext';

interface ProductCardProps {
  product: any;
  userType: 'farmer' | 'buyer';
  showBidInfo?: boolean;
}

export default function ProductCard({ product, userType, showBidInfo }: ProductCardProps) {
  const [showBidModal, setShowBidModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');
  const { placeBid } = useProducts();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const endTime = new Date(product.auctionEndTime).getTime();
      const difference = endTime - now;

      if (difference > 0) {
        const hours = Math.floor(difference / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      } else {
        setTimeLeft('Ended');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [product.auctionEndTime]);

  const handleBidSubmit = (bidAmount: number) => {
    placeBid(product.id, {
      buyerId: 'current-buyer',
      buyerName: 'Jane Smith',
      amount: bidAmount,
      timestamp: new Date()
    });
    setShowBidModal(false);
  };

  const isAuctionActive = new Date() < new Date(product.auctionEndTime);
  const currentBid = product.currentBid || product.basePrice;
  const bidCount = product.bids?.length || 0;
  const myBid = product.bids?.find(bid => bid.buyerId === 'current-buyer');
  const isHighestBidder = myBid && myBid.amount === currentBid;

  return (
    <>
      <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-green-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 group">
        <div className="relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isAuctionActive 
                ? 'bg-green-500/90 text-white' 
                : 'bg-red-500/90 text-white'
            }`}>
              {isAuctionActive ? 'Live Auction' : 'Ended'}
            </span>
          </div>
          {userType === 'buyer' && isHighestBidder && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-yellow-500/90 text-white rounded-full text-xs font-semibold flex items-center space-x-1">
                <Check size={12} />
                <span>Winning</span>
              </span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-green-800 group-hover:text-green-900 transition-colors duration-200">
              {product.name}
            </h3>
            <span className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-medium capitalize">
              {product.category}
            </span>
          </div>

          <p className="text-green-600 text-sm mb-4 line-clamp-2">{product.description}</p>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-green-600 text-sm">Starting Price:</span>
              <span className="font-semibold text-green-800">₹{product.basePrice.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-green-600 text-sm">Current Bid:</span>
              <span className="font-bold text-lg text-emerald-600">₹{currentBid.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-green-600 text-sm">Quantity:</span>
              <span className="font-semibold text-green-800">{product.quantity} {product.unit}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-green-600 text-sm flex items-center space-x-1">
                <Clock size={14} />
                <span>Time Left:</span>
              </span>
              <span className={`font-semibold ${
                timeLeft === 'Ended' ? 'text-red-600' : 'text-orange-600'
              }`}>
                {timeLeft}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-green-600 text-sm flex items-center space-x-1">
                <TrendingUp size={14} />
                <span>Total Bids:</span>
              </span>
              <span className="font-semibold text-green-800">{bidCount}</span>
            </div>

            {userType === 'buyer' && (
              <div className="flex items-center justify-between">
                <span className="text-green-600 text-sm flex items-center space-x-1">
                  <User size={14} />
                  <span>Farmer:</span>
                </span>
                <span className="font-semibold text-green-800">{product.farmerName}</span>
              </div>
            )}
          </div>

          {showBidInfo && myBid && (
            <div className="bg-yellow-50/70 backdrop-blur-sm border border-yellow-200 rounded-xl p-3 mb-4">
              <p className="text-yellow-800 text-sm font-medium">
                Your bid: ₹{myBid.amount.toLocaleString()}
                {isHighestBidder && (
                  <span className="text-green-600 ml-2">(Highest bid!)</span>
                )}
              </p>
            </div>
          )}

          {userType === 'buyer' && isAuctionActive && (
            <button
              onClick={() => setShowBidModal(true)}
              className="w-full px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Gavel size={18} />
              <span>Place Bid</span>
            </button>
          )}

          {!isAuctionActive && (
            <div className="w-full px-4 py-3 bg-gray-200/70 text-gray-600 rounded-xl text-center font-semibold">
              Auction Ended
            </div>
          )}
        </div>
      </div>

      {showBidModal && (
        <BidModal
          product={product}
          onClose={() => setShowBidModal(false)}
          onSubmit={handleBidSubmit}
        />
      )}
    </>
  );
}