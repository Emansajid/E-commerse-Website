'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, X, Heart, ChevronRight, TrendingUp, Sparkles, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import CartSlider from '@/components/CartSlider';

const CategoriesPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems(cartItems.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const categories = [
    {
      id: 1,
      name: 'Electronics',
      icon: '📱',
      description: 'Smartphones, laptops, tablets & more',
      productCount: 234,
      color: 'from-blue-500 to-purple-600',
      bgColor: 'from-blue-50 to-purple-50',
      badge: 'Hot',
      trending: true,
      subcategories: ['Smartphones', 'Laptops', 'Tablets', 'Headphones', 'Cameras']
    },
    {
      id: 2,
      name: 'Fashion',
      icon: '👗',
      description: 'Clothing, accessories & footwear',
      productCount: 567,
      color: 'from-pink-500 to-red-600',
      bgColor: 'from-pink-50 to-red-50',
      badge: 'New',
      trending: true,
      subcategories: ['Women\'s Wear', 'Men\'s Wear', 'Kids Wear', 'Accessories', 'Jewelry']
    },
    {
      id: 3,
      name: 'Home & Living',
      icon: '🏠',
      description: 'Furniture, decor & home essentials',
      productCount: 189,
      color: 'from-green-500 to-teal-600',
      bgColor: 'from-green-50 to-teal-50',
      trending: false,
      subcategories: ['Furniture', 'Kitchen', 'Bedding', 'Decor', 'Storage']
    },
    {
      id: 4,
      name: 'Beauty & Health',
      icon: '💄',
      description: 'Cosmetics, skincare & wellness',
      productCount: 312,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
      badge: 'Sale',
      trending: false,
      subcategories: ['Makeup', 'Skincare', 'Haircare', 'Fragrances', 'Wellness']
    },
    {
      id: 5,
      name: 'Sports & Fitness',
      icon: '⚽',
      description: 'Gym equipment, sportswear & gear',
      productCount: 156,
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
      trending: true,
      subcategories: ['Gym Equipment', 'Sportswear', 'Yoga', 'Cycling', 'Outdoor']
    },
    {
      id: 6,
      name: 'Books & Media',
      icon: '📚',
      description: 'Books, magazines & digital media',
      productCount: 423,
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'from-yellow-50 to-orange-50',
      trending: false,
      subcategories: ['Fiction', 'Non-Fiction', 'Comics', 'Magazines', 'E-Books']
    },
    {
      id: 7,
      name: 'Toys & Games',
      icon: '🎮',
      description: 'Kids toys, board games & gaming',
      productCount: 278,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'from-cyan-50 to-blue-50',
      badge: 'Popular',
      trending: true,
      subcategories: ['Action Figures', 'Board Games', 'Video Games', 'Puzzles', 'Educational']
    },
    {
      id: 8,
      name: 'Automotive',
      icon: '🚗',
      description: 'Car accessories & vehicle parts',
      productCount: 145,
      color: 'from-gray-700 to-gray-900',
      bgColor: 'from-gray-50 to-gray-100',
      trending: false,
      subcategories: ['Car Accessories', 'Bike Parts', 'Tools', 'Electronics', 'Care Products']
    },
    {
      id: 9,
      name: 'Grocery & Food',
      icon: '🛒',
      description: 'Fresh produce, snacks & beverages',
      productCount: 634,
      color: 'from-green-600 to-lime-600',
      bgColor: 'from-green-50 to-lime-50',
      badge: 'Fresh',
      trending: false,
      subcategories: ['Fresh Produce', 'Snacks', 'Beverages', 'Dairy', 'Packaged Food']
    },
    {
      id: 10,
      name: 'Jewelry & Watches',
      icon: '⌚',
      description: 'Watches, rings, necklaces & more',
      productCount: 198,
      color: 'from-amber-500 to-yellow-600',
      bgColor: 'from-amber-50 to-yellow-50',
      badge: 'Luxury',
      trending: true,
      subcategories: ['Watches', 'Rings', 'Necklaces', 'Bracelets', 'Earrings']
    },
    {
      id: 11,
      name: 'Pet Supplies',
      icon: '🐾',
      description: 'Pet food, toys & accessories',
      productCount: 167,
      color: 'from-rose-500 to-pink-600',
      bgColor: 'from-rose-50 to-pink-50',
      trending: false,
      subcategories: ['Dog Supplies', 'Cat Supplies', 'Bird Supplies', 'Fish Supplies', 'Pet Food']
    },
    {
      id: 12,
      name: 'Office Supplies',
      icon: '📝',
      description: 'Stationery, organizers & equipment',
      productCount: 289,
      color: 'from-indigo-500 to-blue-600',
      bgColor: 'from-indigo-50 to-blue-50',
      trending: false,
      subcategories: ['Stationery', 'Organizers', 'Furniture', 'Electronics', 'Printing']
    }
    {
      id: 13,
      name: 'superior',
      icon: '📝',
      description: 'Stationery, organizers & equipment',
      productCount: 289,
      color: 'from-indigo-500 to-blue-600',
      bgColor: 'from-indigo-50 to-blue-50',
      trending: false,
      subcategories: ['Stationery', 'Organizers', 'Furniture', 'Electronics', 'Printing']
    }
  ];

  const trendingCategories = categories.filter(cat => cat.trending);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent cursor-pointer">
              ShopHub
            </h1>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</Link>
            <Link href="/shop" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Shop</Link>
            <Link href="/categories" className="text-orange-500 font-bold">Categories</Link>
            <Link href="/profile" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Profile</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-gray-600 hover:text-orange-500 cursor-pointer transition-colors" />
            <Heart className="w-5 h-5 text-gray-600 hover:text-orange-500 cursor-pointer transition-colors" />
            
            <div 
              onClick={() => setIsCartOpen(true)}
              className="relative cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 text-gray-600 hover:text-orange-500 transition-colors" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItems.length}
                </span>
              )}
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="flex flex-col space-y-4 p-4">
              <Link href="/" className="text-gray-700 hover:text-orange-500">Home</Link>
              <Link href="/shop" className="text-gray-700 hover:text-orange-500">Shop</Link>
              <Link href="/categories" className="text-orange-500 font-bold">Categories</Link>
              <Link href="/profile" className="text-gray-700 hover:text-orange-500">Profile</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Link href="/">
          <Button variant="outline" className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <Badge className="bg-orange-100 text-orange-600 mb-4 px-4 py-2">
            🏷️ Shop by Categories
          </Badge>
          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Browse All Categories
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover thousands of products across 12+ categories. Find exactly what you're looking for!
          </p>
        </div>
      </section>

      {/* Trending Categories Highlight */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8" />
            <h2 className="text-3xl font-black">Trending Now</h2>
          </div>
          <p className="text-orange-100 mb-6">Most popular categories this week</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trendingCategories.map((category) => (
              <Link key={category.id} href={`/shop?category=${category.name}`}>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 hover:bg-opacity-30 transition-all cursor-pointer text-center">
                  <div className="text-4xl mb-2">{category.icon}</div>
                  <p className="font-bold">{category.name}</p>
                  <p className="text-sm text-orange-100">{category.productCount} items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Categories Grid */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-black text-gray-800 mb-8 text-center">
          All Categories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/shop?category=${category.name}`}>
              <div className={`bg-gradient-to-br ${category.bgColor} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-orange-300`}>
                
                {/* Category Header */}
                <div className={`bg-gradient-to-r ${category.color} text-white p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 text-9xl opacity-10">
                    {category.icon}
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-5xl">{category.icon}</div>
                      {category.badge && (
                        <Badge className="bg-white text-gray-800 font-bold">
                          {category.badge}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-2xl font-black mb-1">{category.name}</h3>
                    <p className="text-sm text-white text-opacity-90">{category.description}</p>
                  </div>
                </div>

                {/* Category Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-orange-600" />
                      <span className="font-bold text-gray-800">
                        {category.productCount} Products
                      </span>
                    </div>
                    {category.trending && (
                      <Badge className="bg-orange-100 text-orange-600 border-2 border-orange-300">
                        🔥 Trending
                      </Badge>
                    )}
                  </div>

                  {/* Subcategories */}
                  <div className="space-y-2 mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase">Popular in this category:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.subcategories.slice(0, 3).map((sub, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-white px-3 py-1 rounded-full text-gray-700 border border-gray-200"
                        >
                          {sub}
                        </span>
                      ))}
                      {category.subcategories.length > 3 && (
                        <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-500 border border-gray-200">
                          +{category.subcategories.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Browse Button */}
                  <Button className={`w-full bg-gradient-to-r ${category.color} hover:opacity-90 text-white`}>
                    Browse {category.name}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-black mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Browse our entire collection of products or use our search to find exactly what you need
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button className="bg-white text-orange-600 hover:bg-orange-50 px-8 py-6 text-lg font-bold">
                View All Products
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-6 text-lg font-bold">
              <Search className="w-5 h-5 mr-2" />
              Search Products
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-4 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            ShopHub
          </h2>
          <p className="text-gray-400 mb-6">
            Your one-stop shop for everything you need
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 ShopHub. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Cart Slider */}
      <CartSlider
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

    </div>
  );
};

export default CategoriesPage;