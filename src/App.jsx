// src/App.jsx
import React from 'react';
import './App.css';
import ProductCard from './components/ProductCard'; // Import ProductCard

function App() {
    // Data produk baru: Laptop dan Peralatan Gaming (4 Item)
    const products = [
        { 
            name: "Laptop Gaming Ryzen 9", 
            price: 24500000, 
            isAvailable: true // Item 1: Tersedia
        },
        { 
            name: "Mechanical Keyboard RGB", 
            price: 1350000, 
            isAvailable: true // Item 2: Tersedia
        },
        { 
            name: "Mouse Gaming Wireless X", 
            price: 750000, 
            isAvailable: false // Item 3: Stok Habis (untuk conditional rendering)
        },
        { 
            name: "Headset Gaming Surround 7.1", 
            price: 1899000, 
            isAvailable: true // Item 4: Tersedia
        },
    ];

    return (
        <div className="App">
            
            <h1>Perlengkapan Gaming dan Laptop Terbaik</h1> 
            
            <div style={{ 
                display: 'flex', 
                gap: '20px', 
                flexWrap: 'wrap', 
                justifyContent: 'center',
                padding: '20px'
            }}>
                {/* Looping untuk menampilkan setiap ProductCard */}
                {products.map((product, index) => (
                    <ProductCard
                        key={index}
                        name={product.name}
                        price={product.price}
                        isAvailable={product.isAvailable}
                    />
                ))}
            </div>
            
        </div>
    );
}

export default App;