import React, { useEffect, useState } from 'react';

const FloatingElements = () => {
    // Generate random elements
    const elements = Array.from({ length: 15 });

    return (
        <div style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            pointerEvents: 'none', 
            zIndex: 0,
            overflow: 'hidden'
        }}>
            {elements.map((_, i) => (
                <div 
                    key={i}
                    className="floating-item"
                    style={{
                        position: 'absolute',
                        left: `${Math.random() * 100}%`,
                        top: `-10%`,
                        width: `${Math.random() * 10 + 5}px`,
                        height: `${Math.random() * 10 + 5}px`,
                        background: i % 2 === 0 ? 'var(--color-gold)' : '#fff',
                        opacity: 0.3,
                        borderRadius: '50%',
                        animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                        animationDelay: `${Math.random() * 10}s`
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingElements;
