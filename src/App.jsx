import React, { useState, useEffect } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';
import { CursorProvider } from './context/CursorContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import AnimatedBackground from './components/AnimatedBackground';
import SocialSidebar from './components/SocialSidebar';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <CursorProvider>
        <Cursor />
        <SocialSidebar />
        <BackToTop />
        <AnimatedBackground /> {/* New Immersive Background */}
        <Navbar />
        <Hero />
        <Services /> {/* moved up for flow */}
        <Projects />
        <About />
        <Contact />
      </CursorProvider>
    </ThemeProvider>
  );
}

export default App;
