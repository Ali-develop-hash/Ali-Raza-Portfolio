import React from 'react';
import styled, { keyframes } from 'styled-components';

const move = keyframes`
  0% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(100px, -50px) rotate(120deg); }
  66% { transform: translate(-50px, 100px) rotate(240deg); }
  100% { transform: translate(0, 0) rotate(360deg); }
`;

const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  overflow: hidden;
  background: ${({ theme }) => theme.body};
  transition: background 0.3s ease;
`;

const Orb = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(80px); /* The "Aurora" Soft Blur */
  opacity: 0.4;
  animation: ${move} 20s infinite linear;
`;

const Orb1 = styled(Orb)`
  top: -10%;
  left: -10%;
  width: 50vw;
  height: 50vw;
  background: ${({ theme }) => theme.colors.accent};
  animation-duration: 25s;
`;

const Orb2 = styled(Orb)`
  bottom: -10%;
  right: -10%;
  width: 60vw;
  height: 60vw;
  background: #2962FF; /* Secondary color (Dark Mode) */
  animation-direction: reverse;
  animation-duration: 30s;
`;

const Orb3 = styled(Orb)`
  top: 40%;
  left: 40%;
  width: 40vw;
  height: 40vw;
  background: #800080; /* Tertiary color (Dark Mode) */
  opacity: 0.2;
  animation-duration: 35s;
`;

// Noise texture overlay for texture/premium feel
const Noise = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.05;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
`;

const AnimatedBackground = () => {
  return (
    <Container>
      <Orb1 />
      <Orb2 />
      <Orb3 />
      <Noise />
    </Container>
  );
};

export default AnimatedBackground;
