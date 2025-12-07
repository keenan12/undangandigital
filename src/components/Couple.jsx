import React from 'react';
import coupleImg from '../assets/couple.png'; // Reusing for now, or use specific ones

const Couple = () => {
  return (
    <div className="section" style={{ padding: '2rem 1.5rem', textAlign: 'center', backgroundColor: '#fff' }}>
      
      {/* Groom */}
      <div className="groom" style={{ marginBottom: '3rem' }}>
        <div style={{ 
          width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 1rem',
          border: '3px solid var(--color-gold)', padding: '3px' 
        }}>
          <img src={coupleImg} alt="Groom" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
        </div>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Rusli</h2>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>Putra dari Bpk. Ahmad & Ibu Siti</p>
      </div>

      <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', color: 'var(--color-gold)', margin: '1rem 0' }}>&</div>

      {/* Bride */}
      <div className="bride">
        <div style={{ 
          width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 1rem',
          border: '3px solid var(--color-gold)', padding: '3px' 
        }}>
          <img src={coupleImg} alt="Bride" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
        </div>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Icha</h2>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>Putri dari Bpk. Rudi & Ibu Wati</p>
      </div>

    </div>
  );
};

export default Couple;
