import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';
import { 
  ArrowLeft, Download, RefreshCw, Palette, 
  Settings, Check, Copy 
} from 'lucide-react';
import QRTypeSelector from './QRTypeSelector';
import { generateQRValue } from '../utils/qrHelpers';

const QRGenerator = ({ onBack }) => {
  const [qrType, setQrType] = useState('url');
  const [qrValue, setQrValue] = useState('');
  const [formData, setFormData] = useState({});
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [qrSize, setQrSize] = useState(256);
  const [showCustomization, setShowCustomization] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const qrRef = useRef(null);

  const handleFormChange = (data) => {
    setFormData(data);
    const value = generateQRValue(qrType, data);
    setQrValue(value);
  };

  const downloadQR = async (format = 'png') => {
    if (!qrRef.current) return;

    try {
      if (format === 'png') {
        const canvas = await html2canvas(qrRef.current, {
          backgroundColor: null,
          scale: 3,
        });
        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `qrcode-${qrType}-${Date.now()}.png`;
        link.href = url;
        link.click();
      } else if (format === 'svg') {
        const svg = qrRef.current.querySelector('svg');
        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        const link = document.createElement('a');
        link.download = `qrcode-${qrType}-${Date.now()}.svg`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download QR code. Please try again.');
    }
  };

  const copyToClipboard = async () => {
    try {
      const canvas = await html2canvas(qrRef.current, {
        backgroundColor: null,
        scale: 3,
      });
      canvas.toBlob((blob) => {
        const item = new ClipboardItem({ 'image/png': blob });
        navigator.clipboard.write([item]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const resetSettings = () => {
    setFgColor('#000000');
    setBgColor('#FFFFFF');
    setQrSize(256);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-purple-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-lg font-semibold">Back to Home</span>
          </button>
          
          <h1 className="text-3xl font-bold text-white">QR Code Generator</h1>
          
          <div className="w-24"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Input & Settings */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* QR Type Selector */}
            <div className="glass-effect rounded-2xl p-6 backdrop-blur-lg">
              <h2 className="text-xl font-bold text-white mb-4">Select QR Type</h2>
              <QRTypeSelector 
                selectedType={qrType} 
                onTypeChange={setQrType}
                onFormChange={handleFormChange}
              />
            </div>

            {/* Customization Panel */}
            <motion.div
              className="glass-effect rounded-2xl p-6 backdrop-blur-lg"
            >
              <button
                onClick={() => setShowCustomization(!showCustomization)}
                className="w-full flex items-center justify-between text-white mb-4"
              >
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  <h2 className="text-xl font-bold">Customization</h2>
                </div>
                <Settings className={`w-5 h-5 transition-transform ${showCustomization ? 'rotate-90' : ''}`} />
              </button>

              <AnimatePresence>
                {showCustomization && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-4"
                  >
                    {/* Foreground Color */}
                    <div>
                      <label className="block text-purple-200 mb-2 text-sm font-medium">
                        Foreground Color
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={fgColor}
                          onChange={(e) => setFgColor(e.target.value)}
                          className="w-16 h-12 rounded-lg cursor-pointer border-2 border-white/20"
                        />
                        <input
                          type="text"
                          value={fgColor}
                          onChange={(e) => setFgColor(e.target.value)}
                          className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    {/* Background Color */}
                    <div>
                      <label className="block text-purple-200 mb-2 text-sm font-medium">
                        Background Color
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                          className="w-16 h-12 rounded-lg cursor-pointer border-2 border-white/20"
                        />
                        <input
                          type="text"
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                          className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    {/* Size Slider */}
                    <div>
                      <label className="block text-purple-200 mb-2 text-sm font-medium">
                        QR Code Size: {qrSize}px
                      </label>
                      <input
                        type="range"
                        min="128"
                        max="512"
                        step="32"
                        value={qrSize}
                        onChange={(e) => setQrSize(parseInt(e.target.value))}
                        className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>

                    {/* Reset Button */}
                    <button
                      onClick={resetSettings}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Reset to Default
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Right Panel - QR Preview & Download */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* QR Preview */}
            <div className="glass-effect rounded-2xl p-8 backdrop-blur-lg">
              <h2 className="text-xl font-bold text-white mb-6 text-center">
                QR Code Preview
              </h2>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center items-center"
              >
                {qrValue ? (
                  <div
                    ref={qrRef}
                    className="bg-white p-8 rounded-2xl shadow-2xl"
                    style={{ backgroundColor: bgColor }}
                  >
                    <QRCode
                      value={qrValue}
                      size={qrSize}
                      fgColor={fgColor}
                      bgColor={bgColor}
                      level="H"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-16 text-purple-300">
                    <div className="w-64 h-64 border-4 border-dashed border-purple-400 rounded-2xl flex items-center justify-center mb-4">
                      <span className="text-6xl">📱</span>
                    </div>
                    <p className="text-lg font-medium">Fill in the details to generate QR code</p>
                  </div>
                )}
              </motion.div>

              {/* QR Value Display */}
              {qrValue && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <p className="text-xs text-purple-300 mb-1 font-semibold">Encoded Data:</p>
                  <p className="text-sm text-white break-all font-mono">
                    {qrValue.length > 100 ? `${qrValue.substring(0, 100)}...` : qrValue}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Download Buttons */}
            {qrValue && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-effect rounded-2xl p-6 backdrop-blur-lg space-y-4"
              >
                <h3 className="text-lg font-bold text-white mb-4">Download Options</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => downloadQR('png')}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Download className="w-5 h-5" />
                    PNG
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => downloadQR('svg')}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Download className="w-5 h-5" />
                    SVG
                  </motion.button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={copyToClipboard}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold border border-white/20 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5 text-green-400" />
                      Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      Copy to Clipboard
                    </>
                  )}
                </motion.button>

                {/* Tips */}
                <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                  <p className="text-yellow-200 text-sm">
                    <strong>💡 Tip:</strong> For best print quality, use SVG format. For web use, PNG works great!
                  </p>
                </div>
              </motion.div>
            )}

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-effect rounded-2xl p-6 backdrop-blur-lg"
            >
              <h3 className="text-lg font-bold text-white mb-3">ℹ️ Quick Guide</h3>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li>• Select your QR type from the options above</li>
                <li>• Fill in the required information</li>
                <li>• Customize colors and size if needed</li>
                <li>• Download in your preferred format</li>
                <li>• Test your QR code before printing!</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;