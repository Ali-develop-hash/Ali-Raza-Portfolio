import React from 'react';
import styled from 'styled-components';
import { FiArrowUp } from 'react-icons/fi';

const FooterContainer = styled.footer`
  padding: 2rem 5%;
  background: ${({ theme }) => theme.body};
  border-top: 1px solid ${({ theme }) => theme.border};
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copy = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
`;

const ScrollTop = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.text};
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.3s ease;
  
  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Footer = () => {
    return (
        <FooterContainer>
            <Copy>&copy; {new Date().getFullYear()} Ali Raza. All rights reserved.</Copy>
            <ScrollTop onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Back to Top <FiArrowUp />
            </ScrollTop>
        </FooterContainer>
    );
};

export default Footer;
