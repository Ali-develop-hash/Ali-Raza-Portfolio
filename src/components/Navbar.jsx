import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import FunnyText from './FunnyText';
import { FiMenu, FiX } from 'react-icons/fi';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100px;
  background: transparent;
  backdrop-filter: ${({ $scrolled }) => $scrolled ? 'blur(10px)' : 'none'};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8%;
  z-index: 100;
  transition: all 0.3s ease-in-out;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 5%;
    height: 80px;
  }
`;

const Logo = styled.a`
  font-size: 1.8rem;
  font-weight: 900;
  color: ${({ theme }) => theme.text};
  letter-spacing: -2px;
  cursor: pointer;
  text-decoration: none;
  
  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 3rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 80%; /* Don't cover 100% for a cleaner look */
    background: rgba(5, 5, 16, 0.98); /* Deep navy with high opacity */
    backdrop-filter: blur(20px);
    flex-direction: column;
    justify-content: center;
    gap: 3rem;
    transform: ${({ $isOpen }) => $isOpen ? 'translateX(0)' : 'translateX(100%)'};
    transition: transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
    z-index: 99;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
  }
`;

const NavItem = styled.li`
  a {
    font-size: 1.1rem;
    font-weight: 500;
    color: ${({ theme }) => theme.text};
    text-decoration: none;
    position: relative;
    display: block; 
    transition: all 0.3s ease;
    cursor: pointer;
    
    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
    
    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
        font-size: 2rem; /* Larger on mobile for better UX */
        font-weight: 700;
    }
  }
`;

const MobileToggle = styled.button`
  display: none;
  font-size: 1.8rem;
  color: ${({ theme }) => theme.text};
  z-index: 101;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: block;
  }
`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <Nav $scrolled={scrolled}>
      <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Ali<span>Raza</span>.
      </Logo>

      <MobileToggle onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX /> : <FiMenu />}
      </MobileToggle>

      <NavLinks $isOpen={isOpen}>
        {navItems.map(item => (
          <NavItem key={item.id}>
            <a onClick={() => scrollToSection(item.id)}>
              <FunnyText text={item.label} />
            </a>
          </NavItem>
        ))}
      </NavLinks>
    </Nav>
  );
};

export default Navbar;
