import React from 'react';
import img1 from '../assets/gallery1.png';
import img2 from '../assets/gallery2.png';
import img3 from '../assets/gallery3.png';

const Gallery = () => {
    const images = [img1, img2, img3, img1, img2, img3]; // Duplicated for grid

    return (
        <div className="section" style={{ padding: '3rem 1rem', background: '#fff' }}>
            <h2 className="text-center" style={{ marginBottom: '2rem' }}>Our Gallery</h2>
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', 
                gap: '10px' 
            }}>
                {images.map((src, idx) => (
                    <div key={idx} style={{ overflow: 'hidden', borderRadius: '8px', height: '180px' }}>
                        <img 
                            src={src} 
                            alt={`Gallery ${idx}`} 
                            style={{ 
                                width: '100%', 
                                height: '100%', 
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
