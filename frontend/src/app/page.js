'use client';
import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, ChevronRight, Star, Heart, TrendingUp , Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
const EcommerceHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const featuredProducts = [
    { id: 1, name: 'Classic Sneakers', price: 89.99, discount: 30, image: <img src="/img-2.png" alt="Premium Footwear" />
, rating: 4.5, sales: 234 },
    { id: 2, name: 'Casual Shoes', price: 69.99, discount: 40, image: <img src="/img-3.png" alt="Premium Footwear" />
, rating: 4.8, sales: 456 },
    { id: 3, name: 'Sports Running', price: 129.99, discount: 25, image: <img src="/img-4.png" alt="Premium Footwear" />
, rating: 4.6, sales: 189 },
    { id: 4, name: 'Urban Style', price: 99.99, discount: 35, image: <img src="/img-5.png" alt="Premium Footwear" />
, rating: 4.7, sales: 312 }
  ];

  const categories = [
    { name: 'Electronics', icon: '📱' },
    { name: 'Fashion', icon: '👕' },
    { name: 'Shoes', icon: '👞' },
    { name: 'Sports', icon: '⚽' },
    { name: 'Watches', icon: '⌚' },
    { name: 'Bags', icon: '👜' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                ShopHub
              </h1>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</a>
                <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Shop</a>
                <Link href="/cart" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Cart</Link>
                <Link href="/categories" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Categories</Link>
                <Link href="/profile" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Profile</Link> 
                
                
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              
              
              <Link 
    href="/admin-login"
    className="hidden md:flex items-center space-x-2 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
  >
    <Shield className="w-4 h-4" />
    <span>Admin</span>
  </Link>

              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500">
                  5
                </Badge>
              </Button>

              <Button className="hidden md:block bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                Sign In
              </Button>

              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-3">
              <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Home</a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Shop</a>
              <Link href="/categories" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Categories</Link>
              <Link href="/profile" className="text-gray-700 hover:text-orange-500 transition-colors">Profile</Link> 
            <Link 
        href="/admin-login"
        className="flex items-center space-x-2 text-orange-500 font-bold border-t pt-4"
      >
        <Shield className="w-5 h-5" />
        <span>Admin Login</span>
      </Link>
            </nav>
            
          )}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
  </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200">
              <TrendingUp className="w-4 h-4 mr-1" />
              2025 Collection
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              Create Your
              <span className="block bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Perfect Style
              </span>
            </h2>
            <p className="text-gray-600 text-lg">
              Discover exclusive deals on premium products. Shop the latest trends with up to 40% off on selected items.
            </p>
            <div className="flex flex-wrap gap-4">
             <a href="/shop">
  <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-6 text-lg">
    Shop Now
    <ChevronRight className="w-5 h-5 ml-2" />
  </Button>
</a>
             <a href="/shop">
  <Button variant="outline" className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-6 text-lg">
    View Collection
  </Button>
</a>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-gray-800">10K+</p>
                <p className="text-gray-600 text-sm">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">500+</p>
                <p className="text-gray-600 text-sm">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">4.8★</p>
                <p className="text-gray-600 text-sm">Average Rating</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-orange-400 to-red-600 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">Featured Deal</span>
                  <Badge className="bg-red-500 text-white">-40%</Badge>
                </div>
                <div className="text-center py-8">
                  <div className="text-8xl mb-4"><img src="/img-1.png" alt="Premium Footwear" /></div>
                  <h3 className="text-2xl font-bold mb-2">Premium Footwear</h3>
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-gray-300 text-gray-300" />
                    <span className="text-sm text-gray-600">(234)</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <span className="text-3xl font-bold text-orange-600">$89.99</span>
                    <span className="text-xl text-gray-400 line-through">$149.99</span>
                  </div>
                 <Button 
  onClick={() => {
    alert('✅ Success!\n\n"Premium Footwear" added to cart!\n\nPrice: $89.99\nDiscount: 40%\n\n🎉 Great choice!');
  }}
  className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-6 text-lg"
>
  Shop Now
  <ChevronRight className="w-5 h-5 ml-2" />
</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-3xl">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h3>
          <p className="text-gray-600 text-lg">Explore our wide range of products</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-3">{category.icon}</div>
              <h4 className="font-semibold text-gray-800 mb-1">{category.name}</h4>
              <p className="text-sm text-gray-500">{category.items} items</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge className="bg-orange-100 text-orange-700 mb-4">Hot Deals</Badge>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h3>
          <p className="text-gray-600 text-lg">Don't miss out on these amazing offers</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-8">
                <Badge className="absolute top-4 right-4 bg-red-500 text-white">
                  -{product.discount}%
                </Badge>
                <Button variant="ghost" size="icon" className="absolute top-4 left-4 bg-white hover:bg-gray-100">
                  <Heart className="w-5 h-5" />
                </Button>
                <div className="text-8xl text-center">{product.image}</div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg mb-2">{product.name}</h4>
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">({product.sales})</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-400 line-through">${(product.price / (1 - product.discount / 100)).toFixed(2)}</span>
                  <span className="text-2xl font-bold text-orange-600">${product.price}</span>
                  
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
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
            <div>
              <h5 className="font-semibold mb-4">Customer Service</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Newsletter</h5>
              <p className="text-gray-400 mb-4">Subscribe for exclusive deals</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2 rounded-l-lg text-gray-900"
                />
                <Button className="rounded-l-none bg-gradient-to-r from-orange-500 to-red-600">
                  Subscribe
                </Button>
              </div>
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

export default EcommerceHomepage;