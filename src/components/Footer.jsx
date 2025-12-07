import React from 'react';

const Footer = () => {
  return (
    <div className="section" style={{ padding: '4rem 1.5rem', textAlign: 'center', backgroundColor: 'var(--color-primary)', color: '#fff' }}>
      <p style={{ marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
      </p>
      
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem' }}>
        Wassalamu’alaikum Warahmatullahi Wabarakatuh
      </h3>

      <div style={{ marginTop: '3rem' }}>
        <p>Kami yang berbahagia,</p>
        <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-gold)', margin: '1rem 0' }}>
          Rusli & Icha
        </h2>
        <p>Beserta Keluarga Besar</p>
      </div>
      
      <div style={{ marginTop: '4rem', fontSize: '0.7rem', opacity: 0.7 }}>
        <p>&copy; {new Date().getFullYear()} Rusli & Icha. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
