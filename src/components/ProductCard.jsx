// src/components/ProductCard.jsx
import React from 'react';

// ProductCard menerima props: name, price, isAvailable
const ProductCard = ({ name, price, isAvailable }) => {
    // Fungsi untuk memformat harga menjadi Rp. 1.000.000
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price).replace('IDR', 'Rp.').trim();
    };

    // Tentukan content dan style harga/status
    const statusText = isAvailable
        ? formatPrice(price)
        : "Stok Habis";

    // Conditional inline style: Hijau muda (#A6B28B) jika tersedia, Abu-abu (#6c757d) jika habis
    const statusStyle = {
        color: isAvailable ? '#A6B28B' : '#6c757d', 
        fontWeight: isAvailable ? 'bold' : 'normal',
        fontSize: '1.1em',
        marginTop: '5px'
    };
    
    // Menggunakan Fragment (div) sebagai root element
    return (
        <div className="product-card">
            <div className="product-header">
                <h3>{name}</h3>
            </div>

            <div className="product-details">
                <p>Harga:</p>
                {/* Style diaplikasikan melalui objek statusStyle */}
                <p className="product-status" style={statusStyle}>
                    {statusText}
                </p>
                {/* Tampilkan label "TERSEDIA" hanya jika produk tersedia (Logical &&) */}
                {isAvailable && (
                    <span className="available-label">TERSEDIA</span>
                )}
            </div>
        </div>
    );
};

export default ProductCard;