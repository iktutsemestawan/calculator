import React from 'react';
import AreaCalculator from './components/AreaCalculator'; // Pastikan path ini benar!

function App() {
  return (
    // <div className="App"> biasanya tidak perlu, tetapi bisa digunakan
    // untuk memastikan semua terpusat jika Anda membutuhkannya.
    // Karena AreaCalculator.jsx sudah punya styling full-screen, div ini bisa kosong.
    <>
      <AreaCalculator />
    </>
  );
}

export default App;