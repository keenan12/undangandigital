import React, { useState, useEffect } from 'react';
import Cover from './components/Cover';
import AudioPlayer from './components/AudioPlayer';
import Greeting from './components/Greeting';
import Couple from './components/Couple';
import Story from './components/Story';
import Event from './components/Event';
import Envelope from './components/Envelope';
import GuestBook from './components/GuestBook';
import Footer from './components/Footer';
import FadeInSection from './components/FadeInSection';
import FloatingElements from './components/FloatingElements';
import Quote from './components/Quote';
import Gallery from './components/Gallery';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      setGuestName(to);
    }
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setIsPlaying(true);
    setTimeout(() => {
        const content = document.getElementById('main-content');
        if (content) content.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="container">
        
        <Cover guestName={guestName} onOpen={handleOpen} />
        
        <div id="main-content" style={{ display: isOpen ? 'block' : 'none', minHeight: '100vh', paddingBottom: '0', background: 'var(--color-bg)', position: 'relative' }}>
            
            {/* Background Animation */}
            <FloatingElements />

            <FadeInSection>
              <Greeting />
            </FadeInSection>

            <FadeInSection>
              <Quote />
            </FadeInSection>

            <FadeInSection>
              <Couple />
            </FadeInSection>

            <FadeInSection>
              <Story />
            </FadeInSection>

            <FadeInSection>
              <Event />
            </FadeInSection>

            <FadeInSection>
              <Gallery />
            </FadeInSection>

            <FadeInSection>
              <Envelope />
            </FadeInSection>

            <FadeInSection>
              <GuestBook />
            </FadeInSection>

            <FadeInSection>
              <Footer />
            </FadeInSection>

        </div>

        <AudioPlayer isPlaying={isOpen ? isPlaying : null} onToggle={toggleMusic} />
    </div>
  );
}

export default App;
