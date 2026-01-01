'use client';
import React, { useState } from 'react';
import { ShoppingCart, Heart, Star, Truck, Shield, ArrowLeft, Plus, Minus, X, Trash2, ArrowRight, Check } from 'lucide-react';

const Button = ({ children, className = '', variant = 'default', size = 'default', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-all';
  const variants = {
    default: 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700',
    outline: 'border-2 border-gray-300 bg-white hover:bg-gray-50',
    ghost: 'hover:bg-gray-100'
  };
  const sizes = {
    default: 'px-4 py-2',
    icon: 'w-10 h-10',
    sm: 'px-3 py-1 text-sm'
  };
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Badge = ({ children, className = '' }) => {
  return (
    <span className={`inline-flex items-center justify-center px-2 py-1 text-xs font-semibold rounded ${className}`}>
      {children}
    </span>
  );
};

const CartSlider = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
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

        <div className="overflow-y-auto p-6" style={{ height: 'calc(100vh - 280px)' }}>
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
                    <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center text-4xl flex-shrink-0 shadow-md">
                      {item.image}
                    </div>

                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                      
                      <div className="flex items-center justify-between">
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

        <div className="absolute bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 p-6 space-y-4">
          <div className="flex items-center justify-between text-lg">
            <span className="font-semibold text-gray-700">Subtotal:</span>
            <span className="text-2xl font-bold text-orange-600">${calculateSubtotal()}</span>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/checkout'}
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-6 text-lg rounded-lg font-medium transition-all flex items-center justify-center"
            >
              View Cart & Checkout
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            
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

const ProductDetailPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Blue');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [activeTab, setActiveTab] = useState('description');

  // Sample product data
  const product = {
    id: 1,
    name: 'Wireless AirPods Pro',
    category: 'Electronics',
    price: 249.99,
    originalPrice: 329.99,
    rating: 4.8,
    reviews: 1245,
    image: '🎧',
    inStock: true,
    discount: 24,
    description: 'Experience premium sound quality with our Wireless AirPods Pro. Featuring active noise cancellation, spatial audio, and up to 24 hours of battery life with the charging case.',
    features: [
      'Active Noise Cancellation',
      'Spatial Audio with dynamic head tracking',
      'Adaptive EQ',
      'IPX4 water-resistant',
      'Up to 24 hours battery life'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Blue', 'Black', 'White', 'Red']
  };

  const addToCart = () => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prevItems, { ...product, quantity: quantity }];
    });
    
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeItem = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                ShopHub
              </h1>
              <nav className="hidden md:flex space-x-6">
                <a href="/" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</a>
                <a href="/shop" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Shop</a>
                <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Deals</a>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="w-5 h-5" />
              </Button>

              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="w-5 h-5" />
                {totalCartItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500 text-white">
                    {totalCartItems}
                  </Badge>
                )}
              </Button>

              <Button className="hidden md:block bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => window.history.back()}
              className="flex items-center text-gray-600 hover:text-orange-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            <span className="text-gray-400">/</span>
            <a href="/shop" className="text-gray-600 hover:text-orange-500">Shop</a>
            <span className="text-gray-400">/</span>
            <span className="text-gray-800 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Product Image */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 flex items-center justify-center sticky top-24 h-fit">
            <div className="relative">
              <Badge className="absolute top-0 left-0 bg-red-500 text-white text-lg px-4 py-2">
                -{product.discount}% OFF
              </Badge>
              <div className="text-[200px]">
                {product.image}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-orange-100 text-orange-600 mb-3">{product.category}</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'fill-gray-300 text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 font-medium">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-bold text-orange-600">
                  ${product.price}
                </span>
                <span className="text-3xl text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
                <Badge className="bg-green-100 text-green-700 text-lg px-3 py-1">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </Badge>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-6">
                {product.inStock ? (
                  <>
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-green-600 font-semibold">In Stock - Ready to Ship</span>
                  </>
                ) : (
                  <span className="text-red-600 font-semibold">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-bold text-lg mb-3">Select Size:</h3>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-16 h-16 rounded-lg font-bold transition-all ${
                      selectedSize === size
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg scale-105'
                        : 'bg-white border-2 border-gray-300 hover:border-orange-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-bold text-lg mb-3">Select Color:</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      selectedColor === color
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg scale-105'
                        : 'bg-white border-2 border-gray-300 hover:border-orange-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-bold text-lg mb-3">Quantity:</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-all"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="w-12 h-12 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Add to Cart Buttons */}
            <div className="flex gap-4 pt-6">
              <Button 
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 py-6 text-lg"
                onClick={addToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 py-6 px-8"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-orange-500" />
                <div>
                  <p className="font-semibold">Free Shipping</p>
                  <p className="text-sm text-gray-600">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-orange-500" />
                <div>
                  <p className="font-semibold">2 Year Warranty</p>
                  <p className="text-sm text-gray-600">Full manufacturer warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('description')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'description'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('superior')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'superior'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                superior
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'features'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'reviews'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Reviews
              </button>
            </div>

            <div className="p-8">
              {activeTab === 'description' && (
                <div>
                  <p className="text-gray-700 leading-relaxed text-lg">{product.description}</p>
                </div>
              )}

              {activeTab === 'features' && (
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-lg">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'reviews' && (
                <div className="text-center py-8">
                  <p className="text-gray-600">Customer reviews coming soon!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cart Slider */}
      <CartSlider 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            ShopHub
          </h4>
          <p className="text-gray-400">&copy; 2025 ShopHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ProductDetailPage;