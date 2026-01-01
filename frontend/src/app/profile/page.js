'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, X, Heart, User, Mail, Phone, MapPin, Lock, Camera, Package, CreditCard, Settings, LogOut, Edit2, Save, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const UserProfilePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  
  const [userProfile, setUserProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'United States'
  });

  const [editedProfile, setEditedProfile] = useState({ ...userProfile });

  const handleInputChange = (field, value) => {
    setEditedProfile({ ...editedProfile, [field]: value });
  };

  const handleSaveProfile = () => {
    setUserProfile(editedProfile);
    setIsEditing(false);
    alert('✅ Profile updated successfully!');
  };

  const handleCancelEdit = () => {
    setEditedProfile({ ...userProfile });
    setIsEditing(false);
  };

  const orderHistory = [
    { id: 'ORD-10234', date: '2024-11-15', total: 299.97, status: 'Delivered', items: 3 },
    { id: 'ORD-10189', date: '2024-10-28', total: 149.99, status: 'Delivered', items: 2 },
    { id: 'ORD-10156', date: '2024-10-10', total: 89.99, status: 'Cancelled', items: 1 },
    { id: 'ORD-10123', date: '2024-09-22', total: 449.98, status: 'Delivered', items: 4 },
  ];

  const savedCards = [
    { id: 1, type: 'Visa', last4: '4242', expiry: '12/25', isDefault: true },
    { id: 2, type: 'Mastercard', last4: '8888', expiry: '09/26', isDefault: false },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'bg-green-100 text-green-700 border-green-300';
      case 'Processing': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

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
            <Link href="/categories" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">Categories</Link>
            <Link href="/profile" className="text-orange-500 font-bold">Profile</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-gray-600 hover:text-orange-500 cursor-pointer transition-colors" />
            <Heart className="w-5 h-5 text-gray-600 hover:text-orange-500 cursor-pointer transition-colors" />
            <Link href="/cart">
              <ShoppingCart className="w-5 h-5 text-gray-600 hover:text-orange-500 cursor-pointer transition-colors" />
            </Link>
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
              <Link href="/profile" className="text-orange-500 font-bold">Profile</Link>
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

      {/* Profile Container */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              
              {/* Profile Picture */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                    {userProfile.firstName.charAt(0)}{userProfile.lastName.charAt(0)}
                  </div>
                  <button className="absolute bottom-0 right-0 bg-orange-500 text-white rounded-full p-2 hover:bg-orange-600 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mt-4">
                  {userProfile.firstName} {userProfile.lastName}
                </h3>
                <p className="text-sm text-gray-500">{userProfile.email}</p>
              </div>

              {/* Navigation Tabs */}
              <div className="space-y-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'profile'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'text-gray-700 hover:bg-orange-50'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">My Profile</span>
                </button>

                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'orders'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'text-gray-700 hover:bg-orange-50'
                  }`}
                >
                  <Package className="w-5 h-5" />
                  <span className="font-medium">My Orders</span>
                </button>

                <button
                  onClick={() => setActiveTab('payments')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'payments'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'text-gray-700 hover:bg-orange-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="font-medium">Payment Methods</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'settings'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'text-gray-700 hover:bg-orange-50'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Settings</span>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all">
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            
            {/* Profile Information Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">Profile Information</h2>
                  {!isEditing ? (
                    <Button 
                      onClick={() => setIsEditing(true)}
                      className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleSaveProfile}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button 
                        onClick={handleCancelEdit}
                        variant="outline"
                        className="border-2 border-gray-300"
                      >
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800">
                        {userProfile.firstName}
                      </div>
                    )}
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800">
                        {userProfile.lastName}
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editedProfile.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        {userProfile.email}
                      </div>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editedProfile.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        {userProfile.phone}
                      </div>
                    )}
                  </div>

                  {/* Address - Full Width */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Street Address
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        {userProfile.address}
                      </div>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800">
                        {userProfile.city}
                      </div>
                    )}
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800">
                        {userProfile.state}
                      </div>
                    )}
                  </div>

                  {/* ZIP */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      ZIP Code
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.zip}
                        onChange={(e) => handleInputChange('zip', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800">
                        {userProfile.zip}
                      </div>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Country
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    ) : (
                      <div className="bg-gray-50 px-4 py-3 rounded-xl text-gray-800">
                        {userProfile.country}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Order History</h2>
                
                <div className="space-y-4">
                  {orderHistory.map((order) => (
                    <div 
                      key={order.id}
                      className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-100 hover:border-orange-300 transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-800">{order.id}</h3>
                            <Badge className={`${getStatusColor(order.status)} border-2`}>
                              {order.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">
                            Order Date: {order.date}
                          </p>
                          <p className="text-sm text-gray-600">
                            {order.items} items • Total: ${order.total}
                          </p>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            variant="outline"
                            className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50"
                          >
                            View Details
                          </Button>
                          {order.status === 'Delivered' && (
                            <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                              Reorder
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment Methods Tab */}
            {activeTab === 'payments' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">Payment Methods</h2>
                  <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                    Add New Card
                  </Button>
                </div>

                <div className="space-y-4">
                  {savedCards.map((card) => (
                    <div 
                      key={card.id}
                      className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-100"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="bg-white rounded-lg p-3 shadow-md">
                            <CreditCard className="w-8 h-8 text-orange-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-bold text-gray-800">
                                {card.type} •••• {card.last4}
                              </h3>
                              {card.isDefault && (
                                <Badge className="bg-green-500 text-white">Default</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">Expires: {card.expiry}</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          {!card.isDefault && (
                            <Button 
                              variant="outline"
                              className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50"
                            >
                              Set Default
                            </Button>
                          )}
                          <Button 
                            variant="outline"
                            className="border-2 border-red-500 text-red-600 hover:bg-red-50"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Account Settings</h2>
                
                <div className="space-y-6">
                  {/* Change Password */}
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-white rounded-lg p-3 shadow-md">
                          <Lock className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">Change Password</h3>
                          <p className="text-sm text-gray-600">Update your password regularly</p>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                        Change
                      </Button>
                    </div>
                  </div>

                  {/* Notifications */}
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Notification Preferences</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Email notifications</span>
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-orange-600" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Order updates</span>
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-orange-600" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Promotional emails</span>
                        <input type="checkbox" className="w-5 h-5 text-orange-600" />
                      </label>
                    </div>
                  </div>

                  {/* Delete Account */}
                  <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <h3 className="text-lg font-bold text-red-700 mb-2">Delete Account</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Permanently delete your account and all data. This action cannot be undone.
                    </p>
                    <Button className="bg-red-500 hover:bg-red-600 text-white">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

    </div>
  );
};

export default UserProfilePage;