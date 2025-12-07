import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock } from 'react-icons/fa';

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        Hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Menit: Math.floor((difference / 1000 / 60) % 60),
        Detik: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
      {Object.keys(timeLeft).length > 0 ? Object.keys(timeLeft).map(interval => (
        <div key={interval} style={{ background: 'var(--color-primary)', color: '#fff', padding: '10px', borderRadius: '8px', minWidth: '60px' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{timeLeft[interval]}</div>
          <div style={{ fontSize: '0.7rem' }}>{interval}</div>
        </div>
      )) : <span>Acara Telah Dimulai!</span>}
    </div>
  );
};

const Event = () => {
    // Dummy date: 1 month from now
    const eventDate = new Date();
    eventDate.setMonth(eventDate.getMonth() + 1);
    const dateString = eventDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="section" style={{ padding: '3rem 1.5rem', textAlign: 'center', backgroundColor: '#f9fafb' }}>
      <h2 style={{ marginBottom: '2rem' }}>Save The Date</h2>
      
      <Countdown targetDate={eventDate} />

      <div style={{ marginTop: '1.5rem' }}>
        <a 
            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Rusli+%26+Icha&details=Resepsi+Pernikahan+Rusli+%26+Icha&location=Hotel+Grand+Ballroom" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                backgroundColor: 'var(--color-primary)',
                color: '#fff',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
            <FaCalendarAlt /> Simpan ke Kalender
        </a>
      </div>

      <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Akad */}
        <div style={{ 
            background: '#fff', 
            padding: '2rem', 
            borderRadius: '16px', 
            boxShadow: 'var(--shadow-gold)',
            border: '1px solid var(--color-gold)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', background: 'var(--color-gold)' }}></div>
            <h3 style={{ color: 'var(--color-gold)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Akad Nikah</h3>
            <p><FaCalendarAlt style={{ color: 'var(--color-primary)' }} /> {dateString}</p>
            <p><FaClock style={{ color: 'var(--color-primary)' }} /> 08.00 - 10.00 WIB</p>
            <p style={{ marginTop: '1rem', fontWeight: 'bold' }}><FaMapMarkerAlt style={{ color: 'var(--color-primary)' }} /> Masjid Agung</p>
        </div>

        {/* Resepsi */}
        <div style={{ 
            background: '#fff', 
            padding: '2rem', 
            borderRadius: '16px', 
            boxShadow: 'var(--shadow-gold)',
            border: '1px solid var(--color-gold)',
            position: 'relative'
        }}>
            <h3 style={{ color: 'var(--color-gold)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Resepsi Pernikahan</h3>
            <p><FaCalendarAlt style={{ color: 'var(--color-primary)' }} /> {dateString}</p>
            <p><FaClock style={{ color: 'var(--color-primary)' }} /> 11.00 - 13.00 WIB</p>
            <p style={{ marginTop: '1rem', fontWeight: 'bold' }}><FaMapMarkerAlt style={{ color: 'var(--color-primary)' }} /> Hotel Grand Ballroom</p>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Jl. Jend. Sudirman No. 123</p>
            
            <button style={{ 
                marginTop: '1.5rem', 
                padding: '10px 20px', 
                backgroundColor: 'var(--color-primary)', 
                color: '#fff', 
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <FaMapMarkerAlt /> Lihat Lokasi via Google Maps
            </button>
        </div>
      </div>
    </div>
  );
};

export default Event;
