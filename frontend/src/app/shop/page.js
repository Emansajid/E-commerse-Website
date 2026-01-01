'use client';
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, Heart, Star, Filter, Grid, List, ArrowLeft, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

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
            <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-6 text-lg">
              View Cart & Checkout
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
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

const ProductsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  
  // Backend integration
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = ['All', 'Electronics', 'Fashion', 'Bags', 'Shoes', 'Sports'];

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/products');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      setProducts(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Please make sure backend is running on http://localhost:3001');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  );

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prevItems, { ...product, quantity: 1 }];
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
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                ShopHub
              </h1>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</Link>
                <Link href="/shop" className="text-orange-500 font-bold">Shop</Link>
                <Link href="/categories" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Categories</Link>
                <Link href="/profile" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Profile</Link>
                <Link href="/admin" className="text-gray-700 hover:text-orange-500">Admin</Link>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="bg-transparent outline-none w-64"
                />
                <Search className="w-5 h-5 text-gray-500" />
              </div>
              
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500 text-white">
                  3
                </Badge>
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

      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-800 font-medium">Shop</span>
            </div>
            <p className="text-gray-600">{filteredProducts.length} Products Found</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <aside className="lg:w-64 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-orange-500" />
                Categories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">Sort by:</span>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Top Rated</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-5 h-5" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
                <p className="mt-4 text-gray-600">Loading products...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12 bg-white rounded-xl shadow-md p-8">
                <div className="text-6xl mb-4">⚠️</div>
                <p className="text-red-600 mb-4 font-semibold">{error}</p>
                <button 
                  onClick={fetchProducts}
                  className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow-md p-8">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-600 text-lg">No products found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-8">
                      <Badge className="absolute top-4 right-4 bg-red-500 text-white">
                        -{product.discount}%
                      </Badge>
                      <Button variant="ghost" size="icon" className="absolute bottom-4 right-4 bg-white hover:bg-red-50 hover:text-red-500">
                        <Heart className="w-5 h-5" />
                      </Button>
                      <div className="text-8xl text-center">
                        {product.image}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-sm text-gray-500 mb-2">{product.category}</div>
                      <h4 className="font-bold text-lg mb-2 hover:text-orange-500 cursor-pointer">
                        {product.name}
                      </h4>
                      <div className="flex items-center mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating) 
                                ? 'fill-yellow-400 text-yellow-400' 
                                : 'fill-gray-300 text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600 ml-2">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-bold text-orange-600">
                          ${product.price}
                        </span>
                        <span className="text-lg text-gray-400 line-through">
                          ${product.originalPrice}
                        </span>
                      </div>

                      <Badge className="bg-green-100 text-green-700 mb-4">
                        In Stock
                      </Badge>

                      <div className="flex gap-2">
                        <Button 
                          className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                       <Link href={`/product/${product.id}`}>
  <button 
    className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-4 py-2 rounded-lg font-medium transition-all"
  >
    View
  </button>
</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <CartSlider 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                ShopHub
              </h4>
              <p className="text-gray-400">Your one-stop destination for all your shopping needs.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ShopHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductsPage;