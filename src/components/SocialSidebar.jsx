import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi';
import { socialLinks } from '../data/data';

const Sidebar = styled.div`
  position: fixed;
  left: 1.5rem; /* Closer to edge */
  top: 180px; /* Adjusted below logo */
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }

  /* Thin line connecting from top */
  &::before {
    content: '';
    width: 1px;
    height: 40px;
    background: ${({ theme }) => theme.colors.accent};
    opacity: 0.5;
    margin-bottom: -1rem;
  }
`;

const IconLink = styled.a`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.textSecondary};
  transition: all 0.3s ease;
  
  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: scale(1.2);
  }
`;

const SocialSidebar = () => {
  return (
    <Sidebar>
      <IconLink href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FiGithub />
      </IconLink>
      <IconLink href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <FiLinkedin />
      </IconLink>
      <IconLink href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <FiInstagram />
      </IconLink>
      <IconLink href={`mailto:${socialLinks.email}`} aria-label="Email">
        <FiMail />
      </IconLink>
    </Sidebar>
  );
};

export default SocialSidebar;
