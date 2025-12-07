import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Greeting = () => {
  return (
    <div className="section" style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
      <FaHeart style={{ color: 'var(--color-gold)', fontSize: '2rem', marginBottom: '1rem' }} />
      <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '1rem' }}>
        Assalamu’alaikum Warahmatullahi Wabarakatuh
      </h3>
      <p style={{ fontSize: '0.95rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
        Dengan memohon Rahmat dan Ridho Allah SWT, kami bermaksud menyelenggarakan resepsi pernikahan putra-putri kami:
      </p>
    </div>
  );
};

export default Greeting;
