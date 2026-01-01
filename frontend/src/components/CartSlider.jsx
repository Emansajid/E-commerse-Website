'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const CartSlider = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
  // Calculate total
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  return (
    <>
      {/* Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slider Panel */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6" />
            <div>
              <h2 className="text-2xl font-bold">Shopping Cart</h2>
              <p className="text-sm text-orange-100">{cartItems.length} items</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6" style={{ height: 'calc(100vh - 280px)' }}>
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-2">Add some products to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-100 hover:border-orange-300 transition-all"
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center text-4xl flex-shrink-0 shadow-md">
                      {item.image}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                      
                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="bg-white hover:bg-orange-100 rounded-full p-1 shadow-md transition-colors"
                          >
                            <Minus className="w-4 h-4 text-orange-600" />
                          </button>
                          
                          <span className="w-8 text-center font-bold text-gray-800">{item.quantity}</span>
                          
                          <button
                            onClick={() => onUpdateQuantity(item.id, Math.min(10, item.quantity + 1))}
                            className="bg-white hover:bg-orange-100 rounded-full p-1 shadow-md transition-colors"
                          >
                            <Plus className="w-4 h-4 text-orange-600" />
                          </button>
                        </div>

                        {/* Price & Remove */}
                        <div className="text-right">
                          <p className="text-lg font-bold text-orange-600">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-red-500 hover:text-red-700 text-sm mt-1 flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer - Subtotal & Actions */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 p-6 space-y-4">
          {/* Subtotal */}
          <div className="flex items-center justify-between text-lg">
            <span className="font-semibold text-gray-700">Subtotal:</span>
            <span className="text-2xl font-bold text-orange-600">${calculateSubtotal()}</span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link href="/cart" onClick={onClose}>
              <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-6 text-lg">
                View Cart & Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            
            <Button 
              onClick={onClose}
              variant="outline" 
              className="w-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 py-6 text-lg"
            >
              Continue Shopping
            </Button>
          </div>

          <p className="text-center text-xs text-gray-500">
            🔒 Secure checkout • Free shipping on orders over $100
          </p>
        </div>

      </div>
    </>
  );
};

export default CartSlider;