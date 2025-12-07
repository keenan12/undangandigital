import React from 'react';
import { FaEnvelopeOpenText } from 'react-icons/fa';
import coupleImg from '../assets/couple.png'; 
import bgImg from '../assets/bg.png';

const Cover = ({ guestName, onOpen }) => {
  return (
    <div 
      className="cover-section"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${coupleImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '2rem',
        position: 'relative'
      }}
    >
      <div className="fade-in" style={{ animationDelay: '0.2s' }}>
        <p style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '1rem' }}>The Wedding of</p>
        <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '1rem', lineHeight: '1.2' }}>
          Rusli <br/> <span style={{ fontFamily: 'var(--font-body)', fontSize: '1.5rem', fontStyle: 'italic' }}>&</span> <br/> Icha
        </h1>
      </div>

      <div className="fade-in" style={{ animationDelay: '0.6s', marginTop: '2rem', background: 'rgba(255,255,255,0.2)', padding: '1.5rem', borderRadius: '12px', backdropFilter: 'blur(5px)' }}>
        <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Kepada Yth. Bapak/Ibu/Saudara/i:</p>
        <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '1rem' }}>{guestName}</h3>
        
        <p style={{ fontSize: '0.8rem', marginBottom: '1.5rem', maxWidth: '300px' }}>
          Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di acara pernikahan kami.
        </p>

        <button 
          onClick={onOpen}
          style={{
            backgroundColor: 'var(--color-gold)',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: '50px',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            margin: '0 auto',
            boxShadow: '0 4px 15px rgba(197, 160, 89, 0.4)',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <FaEnvelopeOpenText /> Buka Undangan
        </button>
      </div>
    </div>
  );
};

export default Cover;
