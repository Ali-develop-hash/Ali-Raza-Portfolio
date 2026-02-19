import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { IoRocketSharp } from 'react-icons/io5';

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 0 0 ${({ theme }) => theme.colors.accent}60; }
  70% { box-shadow: 0 0 0 15px ${({ theme }) => theme.colors.accent}00; }
  100% { box-shadow: 0 0 0 0 ${({ theme }) => theme.colors.accent}00; }
`;

const liftOff = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0); }
`;

const Container = styled.div`
  position: fixed;
  bottom: 2.5rem;
  right: 2.5rem;
  z-index: 99;
  display: flex;
  align-items: center;
  gap: 1rem;
  opacity: ${({ $show }) => $show ? 1 : 0};
  visibility: ${({ $show }) => $show ? 'visible' : 'hidden'};
  transform: ${({ $show }) => $show ? 'translateX(0)' : 'translateX(50px)'};
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    bottom: 2rem;
    right: 2rem;
  }
`;

const RocketCircle = styled.div`
  width: 60px;
  height: 60px;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.8rem;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  animation: ${pulseGlow} 2s infinite;

  &:hover {
    transform: scale(1.1);
    animation: ${liftOff} 1s infinite, ${pulseGlow} 2s infinite;
    box-shadow: 0 15px 40px ${({ theme }) => theme.colors.accent}80;
  }
`;

const Label = styled.div`
  background: rgba(15, 15, 26, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(225, 0, 255, 0.2);
  padding: 0.6rem 1rem;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: white;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(10px);
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);

  ${Container}:hover & {
    opacity: 1;
    transform: translateX(0);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      display: none; /* Hide label on mobile to save space */
  }
`;

const BackToTop = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Container $show={show} onClick={scrollToTop}>
            <Label>Launch to Top</Label>
            <RocketCircle>
                <IoRocketSharp />
            </RocketCircle>
        </Container>
    );
};

export default BackToTop;
