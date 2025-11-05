import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, MapPin, Wifi, Mail, Phone, User, 
  MessageSquare, Palette, Download, Zap, 
  Shield, Smartphone 
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Website URLs',
      description: 'Generate QR codes for any website or web page instantly',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Google Maps Location',
      description: 'Share locations with latitude, longitude, or addresses',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: 'WiFi Access',
      description: 'Let guests connect to WiFi by scanning a QR code',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: 'Email Address',
      description: 'Create QR codes with pre-filled email and subject',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Phone & SMS',
      description: 'Enable instant calling or texting with QR codes',
      color: 'from-yellow-500 to-amber-500',
    },
    {
      icon: <User className="w-8 h-8" />,
      title: 'vCard Contact',
      description: 'Share complete contact information digitally',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Plain Text',
      description: 'Encode any text message into a scannable QR code',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Custom Styling',
      description: 'Customize colors, sizes, and add your logo',
      color: 'from-violet-500 to-purple-500',
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: 'Multi-Format Export',
      description: 'Download as PNG or SVG in high resolution',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Generation',
      description: 'Real-time QR code preview as you type',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Privacy Focused',
      description: 'All processing happens in your browser locally',
      color: 'from-emerald-500 to-green-500',
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Mobile Friendly',
      description: 'Works perfectly on all devices and screen sizes',
      color: 'from-lime-500 to-green-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div id="features" className="py-20 px-4 bg-gradient-to-b from-transparent to-purple-900/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Everything you need to create professional QR codes for any purpose
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl p-6 backdrop-blur-lg hover:shadow-2xl transition-all cursor-pointer group"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 text-white group-hover:shadow-lg`}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-purple-200">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-3xl p-8 max-w-3xl mx-auto backdrop-blur-lg">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Create Your QR Code?
            </h3>
            <p className="text-purple-200 mb-6">
              Join thousands of users creating professional QR codes every day
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-lg font-bold shadow-xl hover:shadow-2xl transition-all"
            >
              Get Started Free
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Features;