import React, { useState } from 'react';
import { FaGift, FaCopy, FaCheck } from 'react-icons/fa';
import qrisImg from '../assets/qris.png';

const Envelope = () => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('bank');
  const accountNumber = "1234-5678-9000";

  const handleCopy = () => {
    navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="section" style={{ padding: '3rem 1.5rem', textAlign: 'center', backgroundColor: '#fff', position: 'relative' }}>
      <FaGift style={{ color: 'var(--color-gold)', fontSize: '2rem', marginBottom: '1rem' }} />
      <h2 style={{ marginBottom: '1rem' }}>Wedding Gift</h2>
      <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '2rem' }}>
        Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih Anda, kami ucapkan terima kasih.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button 
            onClick={() => setActiveTab('bank')}
            style={{ 
                padding: '8px 16px', 
                borderRadius: '20px', 
                background: activeTab === 'bank' ? 'var(--color-primary)' : '#eee',
                color: activeTab === 'bank' ? '#fff' : '#555',
                border: 'none',
                fontWeight: '600'
            }}
        >
            Transfer Bank
        </button>
        <button 
            onClick={() => setActiveTab('qris')}
            style={{ 
                padding: '8px 16px', 
                borderRadius: '20px', 
                background: activeTab === 'qris' ? 'var(--color-primary)' : '#eee',
                color: activeTab === 'qris' ? '#fff' : '#555',
                border: 'none',
                fontWeight: '600'
            }}
        >
            QRIS / E-Wallet
        </button>
      </div>

      <div style={{ 
        border: '1px solid #ddd', padding: '1.5rem', borderRadius: '12px', maxWidth: '350px', margin: '0 auto',
        backgroundColor: '#fafafa'
      }}>
        {activeTab === 'bank' ? (
            <>
                <h4 style={{ color: 'var(--color-primary)' }}>Bank BCA</h4>
                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>{accountNumber}</p>
                <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>a.n Rusli</p>

                <button 
                  onClick={handleCopy}
                  style={{
                    backgroundColor: copied ? 'var(--color-primary)' : 'var(--color-gold)',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'background-color 0.3s'
                  }}
                >
                  {copied ? <><FaCheck /> Terkopi</> : <><FaCopy /> Salin No. Rekening</>}
                </button>
            </>
        ) : (
            <>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Scan QRIS</h4>
                <div style={{ background: '#fff', padding: '10px', display: 'inline-block', borderRadius: '8px', border: '1px solid #eee' }}>
                    <img src={qrisImg} alt="QRIS" style={{ width: '200px', height: 'auto' }} />
                </div>
                <p style={{ fontSize: '0.9rem', marginTop: '1rem', color: '#666' }}>Menerima pembayaran dari semua e-wallet dan mobile banking.</p>
            </>
        )}
      </div>
    </div>
  );
};

export default Envelope;
