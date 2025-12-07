import React from 'react';
import floralImg from '../assets/floral.png';

const Quote = () => {
    return (
        <div className="section" style={{ padding: '4rem 2rem', textAlign: 'center', position: 'relative' }}>
            {/* Decorative Top Left */}
            <img src={floralImg} style={{ position: 'absolute', top: 0, left: 0, width: '100px', transform: 'rotate(180deg)', opacity: 0.8 }} alt="" />
            
            <h3 style={{ color: 'var(--color-gold)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Qs. Ar-Rum: 21</h3>
            <p style={{ fontStyle: 'italic', color: '#555', marginBottom: '1rem', lineHeight: '1.8' }}>
                "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
            </p>
            
            {/* Decorative Bottom Right */}
            <img src={floralImg} style={{ position: 'absolute', bottom: 0, right: 0, width: '100px', opacity: 0.8 }} alt="" />
        </div>
    );
};

export default Quote;
