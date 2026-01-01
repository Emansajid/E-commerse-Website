'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, X, Heart, Trash2, Plus, Minus, ArrowLeft, Tag, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';


const CartPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Cart items state
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Wireless AirPods Pro',
      category: 'Electronics',
      price: 249.99,
      originalPrice: 329.99,
      quantity: 1,
      image: '🎧',
      color: 'White',
      size: 'Standard',
      inStock: true
    },
    {
      id: 2,
      name: 'Designer Kurta Set',
      category: 'Fashion',
      price: 79.99,
      originalPrice: 129.99,
      quantity: 2,
      image: '🥻',
      color: 'Blue',
      size: 'M',
      inStock: true
    },
    {
      id: 3,
      name: 'Running Joggers',
      category: 'Shoes',
      price: 99.99,
      originalPrice: 159.99,
      quantity: 1,
      image: '👟',
      color: 'Black',
      size: '42',
      inStock: true
    },
    {
      id: 4,
      name: 'Smart Watch Pro',
      category: 'Watches',
      price: 299.99,
      originalPrice: 449.99,
      quantity: 1,
      image: '⌚',
      color: 'Silver',
      size: 'One Size',
      inStock: true
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const savings = cartItems.reduce((total, item) => total + ((item.originalPrice - item.price) * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax - discount;

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    if (newQuantity > 10) {
      alert('Maximum 10 items per product allowed!');
      return;
    }
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Remove item
  const removeItem = (id) => {
    const item = cartItems.find(i => i.id === id);
    if (window.confirm(`Remove "${item.name}" from cart?`)) {
      setCartItems(cartItems.filter(item => item.id !== id));
      alert('✅ Item removed from cart!');
    }
  };

  // Apply promo code
  const applyPromoCode = () => {
    const validCodes = {
      'SAVE10': 10,
      'SAVE20': 20,
      'FIRST50': 50,
      'WELCOME': 15
    };

    if (validCodes[promoCode.toUpperCase()]) {
      setDiscount(validCodes[promoCode.toUpperCase()]);
      alert(`✅ Promo code applied! You saved $${validCodes[promoCode.toUpperCase()]}`);
    } else {
      alert('❌ Invalid promo code!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 p-2 rounded-lg">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                  ShopHub
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</Link>
              <Link href="/shop" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Shop</Link>
              <Link href="/cart" className="text-orange-500 font-bold">Cart</Link>
              <Link href="/categories" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Categories</Link>
              <Link href="/profile" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Profile</Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:text-orange-500 transition-colors" />
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-orange-500 cursor-pointer" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              </div>
              <Heart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-orange-500 transition-colors" />
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-3">
              <Link href="/" className="block text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</Link>
              <Link href="/shop" className="block text-gray-700 hover:text-orange-500 transition-colors font-medium">Shop</Link>
              <Link href="/cart" className="block text-orange-500 font-bold">Cart</Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Back Button */}
        <Link href="/shop" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors w-fit mb-6">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Continue Shopping
        </Link>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          // Empty Cart
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some products to get started!</p>
            <Link href="/shop">
              <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-6 text-lg">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Cart Items - Left Side */}
            <div className="lg:col-span-2 space-y-4">
              
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex flex-col sm:flex-row gap-6">
                    
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-6xl">
                        {item.image}
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link href={`/product/${item.id}`}>
                            <h3 className="text-xl font-bold text-gray-800 hover:text-orange-500 cursor-pointer">
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-gray-500">{item.category}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Color & Size */}
                      <div className="flex gap-4 mb-3 text-sm text-gray-600">
                        <div>Color: <span className="font-medium">{item.color}</span></div>
                        <div>Size: <span className="font-medium">{item.size}</span></div>
                      </div>

                      {/* Stock Status */}
                      {item.inStock ? (
                        <Badge className="bg-green-100 text-green-700 mb-4">
                          ✅ In Stock
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-700 mb-4">
                          ❌ Out of Stock
                        </Badge>
                      )}

                      {/* Price & Quantity */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        
                        {/* Price */}
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-orange-600">
                              ${item.price}
                            </span>
                            <span className="text-lg text-gray-400 line-through">
                              ${item.originalPrice}
                            </span>
                          </div>
                          <p className="text-sm text-green-600 font-medium">
                            You save ${(item.originalPrice - item.price).toFixed(2)}
                          </p>
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 rounded-lg border-2 border-orange-500 text-orange-500 hover:bg-orange-50 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-xl font-bold w-12 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 rounded-lg border-2 border-orange-500 text-orange-500 hover:bg-orange-50 flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                      </div>

                      {/* Subtotal */}
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 font-medium">Subtotal:</span>
                          <span className="text-2xl font-bold text-gray-800">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              ))}

            </div>

            {/* Order Summary - Right Side */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                    />
                    <Button
                      onClick={applyPromoCode}
                      variant="outline"
                      className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50"
                    >
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Try: SAVE10, SAVE20, FIRST50, WELCOME
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-green-600">
                    <span>Savings</span>
                    <span className="font-medium">-${savings.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Tax (8%)</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="flex items-center gap-2">
                        <Tag className="w-4 h-4" />
                        Promo Discount
                      </span>
                      <span className="font-medium">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6 pb-6 border-b">
                  <span className="text-xl font-bold text-gray-800">Total</span>
                  <span className="text-3xl font-bold text-orange-600">
                    ${total.toFixed(2)}
                  </span>
                </div>

                {/* Free Shipping Notice */}
                {shipping > 0 && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-orange-800">
                      <span className="font-bold">💡 Tip:</span> Add ${(100 - subtotal).toFixed(2)} more to get FREE shipping!
                    </p>
                  </div>
                )}

                {/* Checkout Button */}
                <Link href="/checkout">
  <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-6 text-lg mb-4">
    Proceed to Checkout
  </Button>
</Link>

                <Link href="/shop">
                  <Button variant="outline" className="w-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 py-6 text-lg">
                    Continue Shopping
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Truck className="w-5 h-5 text-orange-500" />
                    <span>Free shipping on orders over $100</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Shield className="w-5 h-5 text-orange-500" />
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">ShopZee</h3>
              <p className="text-gray-400">Your one-stop shop for everything you need.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
                <li><Link href="/shop" className="hover:text-orange-500">Shop</Link></li>
                <li><Link href="/cart" className="hover:text-orange-500">Cart</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-500">Contact Us</a></li>
                <li><a href="#" className="hover:text-orange-500">Shipping Info</a></li>
                <li><a href="#" className="hover:text-orange-500">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-orange-500">📘</a>
                <a href="#" className="hover:text-orange-500">📷</a>
                <a href="#" className="hover:text-orange-500">🐦</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ShopZee. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default CartPage;