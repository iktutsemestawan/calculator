import React, { useState, useMemo } from 'react';

// Objek Konfigurasi untuk Bangun Datar
const SHAPES_CONFIG = {
  RECTANGLE: { name: 'Persegi Panjang', icon: '◱', fields: [{ label: 'Panjang', name: 'length', symbol: 'p' }, { label: 'Lebar', name: 'width', symbol: 'l' }] },
  CIRCLE: { name: 'Lingkaran', icon: '⬤', fields: [{ label: 'Jari-Jari', name: 'radius', symbol: 'r' }] },
  TRIANGLE: { name: 'Segitiga', icon: '▲', fields: [{ label: 'Alas', name: 'base', symbol: 'a' }, { label: 'Tinggi', name: 'height', symbol: 't' }] },
  TRAPEZOID: { name: 'Trapesium', icon: '⏢', fields: [{ label: 'Sisi Atas', name: 'baseA', symbol: 'a' }, { label: 'Sisi Bawah', name: 'baseB', symbol: 'b' }, { label: 'Tinggi', name: 'height', symbol: 't' }] },
  PARALLELOGRAM: { name: 'Jajar Genjang', icon: '▰', fields: [{ label: 'Alas', name: 'base', symbol: 'a' }, { label: 'Tinggi', name: 'height', symbol: 't' }] },
  RHOMBUS: { name: 'Belah Ketupat', icon: '◇', fields: [{ label: 'Diagonal 1', name: 'diagonal1', symbol: 'd₁' }, { label: 'Diagonal 2', name: 'diagonal2', symbol: 'd₂' }] },
};

// --- Komponen Input yang Disederhanakan (Reusable) ---
const InputField = React.memo(({ label, name, placeholder, formulaSymbol, value, onChange }) => (
  <div className="mb-4">
    <label className="block mb-1 text-sm font-semibold text-gray-700">
      {label} <span className="text-blue-500 font-extrabold text-lg">{formulaSymbol}</span>:
    </label>
    <input 
      type="text" 
      name={name} 
      value={value} 
      onChange={onChange} 
      className="w-full p-3 border border-gray-300 rounded-lg shadow-inner bg-white/70 backdrop-blur-sm 
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500" 
      placeholder={placeholder}
    />
  </div>
));

const AreaCalculator = () => {
  const [selectedShape, setSelectedShape] = useState(SHAPES_CONFIG.RECTANGLE.name);
  const [inputs, setInputs] = useState({});
  
  // Ambil konfigurasi bentuk yang sedang aktif
  const currentShapeConfig = Object.values(SHAPES_CONFIG).find(s => s.name === selectedShape);

  // Fungsi utilitas untuk pembulatan rapi (maksimal 2 desimal)
  const roundToTwoDecimals = (value) => {
    return Math.round(value * 100) / 100;
  };

  // Logika Perhitungan Luas
  const calculatedArea = useMemo(() => {
    const getVal = (key) => parseFloat(inputs[key]) || 0; 
    let area = null;

    switch (selectedShape) {
      case SHAPES_CONFIG.RECTANGLE.name:
        area = getVal('length') * getVal('width');
        break;
      case SHAPES_CONFIG.CIRCLE.name:
        area = Math.PI * Math.pow(getVal('radius'), 2);
        break;
      case SHAPES_CONFIG.TRIANGLE.name:
        area = 0.5 * getVal('base') * getVal('height');
        break;
      case SHAPES_CONFIG.TRAPEZOID.name:
        area = 0.5 * (getVal('baseA') + getVal('baseB')) * getVal('height');
        break;
      case SHAPES_CONFIG.PARALLELOGRAM.name:
        area = getVal('base') * getVal('height');
        break;
      case SHAPES_CONFIG.RHOMBUS.name:
        area = 0.5 * getVal('diagonal1') * getVal('diagonal2');
        break;
      default:
        area = null;
    }

    // Terapkan Pembulatan Rapi dan format output
    if (area > 0) {
        const roundedArea = roundToTwoDecimals(area);
        // Menggunakan toLocaleString untuk format angka dengan koma (separator) jika diperlukan
        return roundedArea.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }
    
    return null;

  }, [selectedShape, inputs]);

  // Handle perubahan input field
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Hanya izinkan angka dan titik desimal
    if (/^\d*\.?\d*$/.test(value) || value === '') {
        setInputs(prev => ({ ...prev, [name]: value }));
    }
  };

  // Handle perubahan bentuk
  const handleShapeChange = (shapeName) => {
    setSelectedShape(shapeName);
    // Reset input saat bentuk berubah
    setInputs({});
  };
  
  // Fungsi untuk merender semua input fields dari konfigurasi
  const renderInputs = () => {
    return currentShapeConfig.fields.map(field => (
        <InputField
            key={field.name}
            label={field.label}
            name={field.name}
            placeholder={`Masukkan ${field.label}`}
            formulaSymbol={field.symbol}
            value={inputs[field.name] || ''}
            onChange={handleInputChange}
        />
    ));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-blue-600 p-4">
      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-xl transition duration-500 hover:shadow-blue-500/50">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-2">
          {currentShapeConfig.icon} Kalkulator Luas Bangun Datar
        </h1>
        <p className="text-center text-lg text-blue-700 font-medium mb-6">Hitung Luas: {selectedShape}</p>
        
        {/* Pilihan Bentuk (Button Group) */}
        <div className="mb-8 grid grid-cols-3 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {Object.values(SHAPES_CONFIG).map(shape => (
            <button
              key={shape.name}
              onClick={() => handleShapeChange(shape.name)}
              className={`p-3 text-center rounded-lg font-semibold text-xs shadow-md transition duration-300 transform 
                          ${selectedShape === shape.name 
                            ? 'bg-blue-600 text-white ring-4 ring-blue-300 scale-105' 
                            : 'bg-gray-200 text-gray-700 hover:bg-blue-100 hover:text-blue-600'
                          }`}
              title={shape.name}
            >
              <span className='text-lg block mb-1'>{shape.icon}</span>
              {shape.name}
            </button>
          ))}
        </div>

        {/* Input Dimensions */}
        <div className="mb-6 p-4 border border-blue-300/50 rounded-xl bg-blue-50/50">
          {renderInputs()}
        </div>
        
        {/* Hasil */}
        <div className="mt-8 p-6 bg-blue-700 rounded-xl text-white shadow-lg relative overflow-hidden">
          {/* Efek Putaran Keren */}
          <div className={`absolute inset-0 bg-white/10 ${calculatedArea ? 'animate-spin-slow' : ''}`} style={{borderRadius: '50%', width: '150%', height: '150%', top: '-25%', left: '-25%', opacity: 0.1}}></div>
          
          <p className="text-xl font-light opacity-80 z-10 relative">Hasil Luas:</p>
          <p className={`text-6xl font-extrabold mt-2 z-10 relative transition-all duration-500 ${calculatedArea ? 'text-yellow-300' : 'text-gray-300'}`}>
            {calculatedArea !== null ? calculatedArea : '0'}
          </p>
          <p className="text-sm opacity-70 mt-2 z-10 relative">satuan luas</p>
        </div>
      </div>
    </div>
  );
};

export default AreaCalculator;