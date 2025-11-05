import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import Features from './components/Features';
import QRGenerator from './components/QRGenerator';

function App() {
  const [showGenerator, setShowGenerator] = useState(false);

  return (
    <div className="min-h-screen">
      {!showGenerator ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero onGetStarted={() => setShowGenerator(true)} />
          <Features />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <QRGenerator onBack={() => setShowGenerator(false)} />
        </motion.div>
      )}
    </div>
  );
}

export default App;