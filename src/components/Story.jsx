import React from 'react';
import { FaHeart, FaRing, FaComment } from 'react-icons/fa';

const Story = () => {
    const stories = [
        {
            year: "2018",
            title: "Pertama Bertemu",
            desc: "Kami bertemu pertama kali di acara kampus. Tidak ada yang spesial saat itu, hanya perkenalan biasa.",
            icon: <FaComment />
        },
        {
            year: "2020",
            title: "Mulai Serius",
            desc: "Setelah berteman cukup lama, kami memutuskan untuk menjalin hubungan yang lebih serius.",
            icon: <FaHeart />
        },
        {
            year: "2023",
            title: "Lamaran",
            desc: "Rusli memberanikan diri untuk melamar Icha di hadapan kedua orang tua.",
            icon: <FaRing />
        }
    ];

    return (
        <div className="section" style={{ padding: '4rem 1.5rem', background: '#fff', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '3rem' }}>Love Story</h2>
            
            <div style={{ position: 'relative', maxWidth: '500px', margin: '0 auto' }}>
                {/* Vertical Line */}
                <div style={{ 
                    position: 'absolute', 
                    left: '50%', 
                    top: '0', 
                    bottom: '0', 
                    width: '2px', 
                    background: 'var(--color-gold)', 
                    transform: 'translateX(-50%)' 
                }}></div>

                {stories.map((item, idx) => (
                    <div key={idx} style={{ position: 'relative', marginBottom: '3rem' }}>
                        {/* Icon */}
                        <div style={{ 
                            width: '40px', 
                            height: '40px', 
                            background: '#fff', 
                            border: '2px solid var(--color-gold)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--color-primary)',
                            position: 'relative',
                            zIndex: 2,
                            margin: '0 auto 1rem'
                        }}>
                            {item.icon}
                        </div>

                        {/* Content */}
                        <div style={{ 
                            background: '#f9fafb', 
                            padding: '1.5rem', 
                            borderRadius: '12px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            position: 'relative',
                            zIndex: 1
                        }}>
                            <span style={{ 
                                display: 'inline-block', 
                                padding: '4px 12px', 
                                background: 'var(--color-primary)', 
                                color: '#fff', 
                                borderRadius: '20px', 
                                fontSize: '0.8rem',
                                marginBottom: '0.5rem'
                            }}>{item.year}</span>
                            <h3 style={{ color: 'var(--color-gold)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                            <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.6' }}>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Story;
