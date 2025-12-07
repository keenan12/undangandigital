import React, { useState } from 'react';
import { FaPenNib } from 'react-icons/fa';

const GuestBook = () => {
  const [messages, setMessages] = useState([
    { name: "Andi", confirmation: "Hadir", message: "Selamat menempuh hidup baru!", time: "Baru saja" },
    { name: "Budi", confirmation: "Masih Ragu", message: "Semoga lancar sampai hari H.", time: "1 jam yang lalu" },
  ]);

  const [form, setForm] = useState({ name: '', confirmation: 'Hadir', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    
    setMessages([
      { ...form, time: "Baru saja" },
      ...messages
    ]);
    setForm({ name: '', confirmation: 'Hadir', message: '' });
  };

  return (
    <div className="section" style={{ padding: '3rem 1.5rem', backgroundColor: '#f9fafb' }}>
      <div className="text-center" style={{ marginBottom: '2rem' }}>
        <FaPenNib style={{ color: 'var(--color-gold)', fontSize: '1.5rem', marginBottom: '1rem' }} />
        <h2>Kirim Ucapan & Doa</h2>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>Mohon isi form di bawah ini untuk konfirmasi kehadiran.</p>
      </div>

      <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-soft)', marginBottom: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="Nama" 
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
          />
          <select 
            value={form.confirmation}
            onChange={e => setForm({...form, confirmation: e.target.value})}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
          >
            <option value="Hadir">Hadir</option>
            <option value="Masih Ragu">Masih Ragu</option>
            <option value="Maaf Tidak Bisa Hadir">Maaf Tidak Bisa Hadir</option>
          </select>
          <textarea 
            placeholder="Ucapan & Doa" 
            value={form.message}
            onChange={e => setForm({...form, message: e.target.value})}
            rows="4"
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd', resize: 'vertical' }}
          />
          <button 
            type="submit"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: '#fff',
              padding: '12px',
              borderRadius: '6px',
              fontWeight: '600'
            }}
          >
            Kirim Ucapan
          </button>
        </form>
      </div>

      <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ background: '#fff', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--color-gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <strong style={{ color: 'var(--color-primary)' }}>{msg.name}</strong>
              <span style={{ fontSize: '0.8rem', backgroundColor: msg.confirmation === 'Hadir' ? '#e6fffa' : '#fff5f5', color: msg.confirmation === 'Hadir' ? '#2c7a7b' : '#c53030', padding: '2px 6px', borderRadius: '4px' }}>{msg.confirmation}</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#444' }}>{msg.message}</p>
            <small style={{ color: '#999', fontSize: '0.7rem', marginTop: '0.5rem', display: 'block' }}>{msg.time}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuestBook;
