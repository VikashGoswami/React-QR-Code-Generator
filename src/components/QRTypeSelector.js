import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, MapPin, Wifi, Mail, Phone, User, 
  MessageSquare, Instagram, Facebook, Twitter 
} from 'lucide-react';

const QRTypeSelector = ({ selectedType, onTypeChange, onFormChange }) => {
  const [formData, setFormData] = useState({});

  const qrTypes = [
    { id: 'url', label: 'Website URL', icon: <Globe className="w-5 h-5" /> },
    { id: 'maps', label: 'Google Maps', icon: <MapPin className="w-5 h-5" /> },
    { id: 'wifi', label: 'WiFi', icon: <Wifi className="w-5 h-5" /> },
    { id: 'email', label: 'Email', icon: <Mail className="w-5 h-5" /> },
    { id: 'phone', label: 'Phone', icon: <Phone className="w-5 h-5" /> },
    { id: 'sms', label: 'SMS', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'vcard', label: 'vCard', icon: <User className="w-5 h-5" /> },
    { id: 'text', label: 'Plain Text', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'instagram', label: 'Instagram', icon: <Instagram className="w-5 h-5" /> },
    { id: 'facebook', label: 'Facebook', icon: <Facebook className="w-5 h-5" /> },
    { id: 'twitter', label: 'Twitter/X', icon: <Twitter className="w-5 h-5" /> },
  ];

  useEffect(() => {
    setFormData({});
  }, [selectedType]);

  useEffect(() => {
    onFormChange(formData);
  }, [formData, onFormChange]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderForm = () => {
    switch (selectedType) {
      case 'url':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Website URL *
              </label>
              <input
                type="url"
                placeholder="https://example.com"
                value={formData.url || ''}
                onChange={(e) => handleInputChange('url', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        );

      case 'maps':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-purple-200 mb-2 text-sm font-medium">
                  Latitude *
                </label>
                <input
                  type="text"
                  placeholder="28.6139"
                  value={formData.latitude || ''}
                  onChange={(e) => handleInputChange('latitude', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-purple-200 mb-2 text-sm font-medium">
                  Longitude *
                </label>
                <input
                  type="text"
                  placeholder="77.2090"
                  value={formData.longitude || ''}
                  onChange={(e) => handleInputChange('longitude', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Place Name (Optional)
              </label>
              <input
                type="text"
                placeholder="India Gate, New Delhi"
                value={formData.placeName || ''}
                onChange={(e) => handleInputChange('placeName', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <p className="text-xs text-purple-300">
              💡 Tip: Get coordinates from Google Maps by right-clicking a location
            </p>
          </div>
        );

      case 'wifi':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Network Name (SSID) *
              </label>
              <input
                type="text"
                placeholder="MyWiFiNetwork"
                value={formData.ssid || ''}
                onChange={(e) => handleInputChange('ssid', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Password *
              </label>
              <input
                type="text"
                placeholder="YourPassword123"
                value={formData.password || ''}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Security Type *
              </label>
              <select
                value={formData.encryption || 'WPA'}
                onChange={(e) => handleInputChange('encryption', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None (Open)</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="hidden"
                checked={formData.hidden || false}
                onChange={(e) => handleInputChange('hidden', e.target.checked)}
                className="w-4 h-4 rounded accent-purple-500"
              />
              <label htmlFor="hidden" className="text-purple-200 text-sm">
                Hidden Network
              </label>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Subject (Optional)
              </label>
              <input
                type="text"
                placeholder="Hello!"
                value={formData.subject || ''}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Message Body (Optional)
              </label>
              <textarea
                placeholder="Your message here..."
                value={formData.body || ''}
                onChange={(e) => handleInputChange('body', e.target.value)}
                rows="4"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>
        );

      case 'phone':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Phone Number *
              </label>
              <input
                type="tel"
                placeholder="+1234567890"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <p className="text-xs text-purple-300">
              💡 Include country code (e.g., +1 for US, +91 for India)
            </p>
          </div>
        );

      case 'sms':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Phone Number *
              </label>
              <input
                type="tel"
                placeholder="+1234567890"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Message (Optional)
              </label>
              <textarea
                placeholder="Your pre-filled SMS message..."
                value={formData.message || ''}
                onChange={(e) => handleInputChange('message', e.target.value)}
                rows="4"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>
        );

      case 'vcard':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-purple-200 mb-2 text-sm font-medium">
                  First Name *
                </label>
                <input
                  type="text"
                  placeholder="John"
                  value={formData.firstName || ''}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-purple-200 mb-2 text-sm font-medium">
                  Last Name *
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={formData.lastName || ''}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Organization (Optional)
              </label>
              <input
                type="text"
                placeholder="Company Name"
                value={formData.organization || ''}
                onChange={(e) => handleInputChange('organization', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+1234567890"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john.doe@example.com"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Website
              </label>
              <input
                type="url"
                placeholder="https://example.com"
                value={formData.website || ''}
                onChange={(e) => handleInputChange('website', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Address
              </label>
              <textarea
                placeholder="Street, City, State, ZIP, Country"
                value={formData.address || ''}
                onChange={(e) => handleInputChange('address', e.target.value)}
                rows="3"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Text Content *
              </label>
              <textarea
                placeholder="Enter any text you want to encode..."
                value={formData.text || ''}
                onChange={(e) => handleInputChange('text', e.target.value)}
                rows="6"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
            <p className="text-xs text-purple-300">
              {formData.text ? `${formData.text.length} characters` : '0 characters'}
            </p>
          </div>
        );

      case 'instagram':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Instagram Username *
              </label>
              <div className="flex items-center gap-2">
                <span className="text-white text-xl">@</span>
                <input
                  type="text"
                  placeholder="username"
                  value={formData.username || ''}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        );

      case 'facebook':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Facebook Profile URL or Username *
              </label>
              <input
                type="text"
                placeholder="username or https://facebook.com/username"
                value={formData.username || ''}
                onChange={(e) => handleInputChange('username', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        );

      case 'twitter':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-purple-200 mb-2 text-sm font-medium">
                Twitter/X Username *
              </label>
              <div className="flex items-center gap-2">
                <span className="text-white text-xl">@</span>
                <input
                  type="text"
                  placeholder="username"
                  value={formData.username || ''}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Type Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {qrTypes.map((type) => (
          <motion.button
            key={type.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onTypeChange(type.id)}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl font-semibold transition-all ${
              selectedType === type.id
                ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg'
                : 'bg-white/10 text-purple-200 hover:bg-white/20'
            }`}
          >
            {type.icon}
            <span className="text-sm">{type.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Form Fields */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedType}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderForm()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default QRTypeSelector;