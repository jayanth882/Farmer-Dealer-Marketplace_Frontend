import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Bid {
  buyerId: string;
  buyerName: string;
  amount: number;
  timestamp: Date;
}

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  basePrice: number;
  currentBid?: number;
  quantity: number;
  unit: string;
  auctionEndTime: Date;
  status: 'active' | 'completed';
  farmerId: string;
  farmerName: string;
  imageUrl: string;
  bids?: Bid[];
  createdAt: Date;
}

interface ProductContextType {
  products: Product[];
  addProduct: (productData: Omit<Product, 'id'>) => void;
  placeBid: (productId: string, bid: Bid) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Fresh Organic Tomatoes',
      description: 'Premium quality organic tomatoes grown without pesticides. Perfect for cooking and salads.',
      category: 'vegetables',
      basePrice: 150,
      currentBid: 185,
      quantity: 50,
      unit: 'kg',
      auctionEndTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
      status: 'active',
      farmerId: 'farmer1',
      farmerName: 'Rajesh Kumar',
      imageUrl: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg',
      bids: [
        { buyerId: 'buyer1', buyerName: 'Amit Sharma', amount: 165, timestamp: new Date() },
        { buyerId: 'buyer2', buyerName: 'Priya Singh', amount: 185, timestamp: new Date() }
      ],
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'Basmati Rice Premium',
      description: 'Authentic basmati rice with long grains and aromatic fragrance. Aged for perfect texture.',
      category: 'grains',
      basePrice: 120,
      currentBid: 145,
      quantity: 100,
      unit: 'kg',
      auctionEndTime: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12 hours from now
      status: 'active',
      farmerId: 'farmer2',
      farmerName: 'Sunita Devi',
      imageUrl: 'https://images.pexels.com/photos/33239/wheat-field-wheat-yellow-grain.jpg',
      bids: [
        { buyerId: 'buyer1', buyerName: 'Amit Sharma', amount: 135, timestamp: new Date() },
        { buyerId: 'buyer3', buyerName: 'Rohit Patel', amount: 145, timestamp: new Date() }
      ],
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'Fresh Alphonso Mangoes',
      description: 'Sweet and juicy Alphonso mangoes from Konkan region. Perfect ripeness guaranteed.',
      category: 'fruits',
      basePrice: 300,
      currentBid: 350,
      quantity: 25,
      unit: 'kg',
      auctionEndTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      status: 'active',
      farmerId: 'farmer3',
      farmerName: 'Madhav Patil',
      imageUrl: 'https://images.pexels.com/photos/2090900/pexels-photo-2090900.jpeg',
      bids: [
        { buyerId: 'buyer2', buyerName: 'Priya Singh', amount: 320, timestamp: new Date() },
        { buyerId: 'buyer1', buyerName: 'Amit Sharma', amount: 350, timestamp: new Date() }
      ],
      createdAt: new Date()
    }
  ]);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const placeBid = (productId: string, bid: Bid) => {
    setProducts(prev => prev.map(product => {
      if (product.id === productId) {
        const newBids = [...(product.bids || []), bid];
        return {
          ...product,
          bids: newBids,
          currentBid: bid.amount
        };
      }
      return product;
    }));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, placeBid }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}