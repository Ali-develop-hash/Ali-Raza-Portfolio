import React, { useState } from 'react';
import styled from 'styled-components';
import FunnyText from './FunnyText';
import { FiArrowUpRight, FiMail } from 'react-icons/fi';
import { IoRocketSharp } from 'react-icons/io5';
import { socialLinks } from '../data/data';

const SectionContainer = styled.section`
  padding: 100px 8% 50px 8%;
  background: transparent; /* Changed from #020205 to allow animated background to show */
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 80px 5% 50px 5%;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  align-items: start;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const Header = styled.div`
    display: flex;
    flex-direction: column;
`;

const BigTitle = styled.h2`
    font-size: clamp(3rem, 10vw, 8rem); /* Slightly smaller base and cap */
    line-height: 0.9;
    color: ${({ theme }) => theme.text};
    margin-bottom: 2rem;
    font-weight: 800;
    letter-spacing: -0.04em;
    
    span {
        display: block;
        color: ${({ theme }) => theme.colors.accent};
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
        font-size: clamp(2.5rem, 12vw, 4rem); /* Significantly smaller on mobile */
        margin-bottom: 1.5rem;
        word-break: break-word;
    }
`;

const SubText = styled.p`
    font-size: 1.1rem; /* Slightly smaller */
    color: ${({ theme }) => theme.textSecondary};
    max-width: 450px;
    margin-bottom: 3rem;
    line-height: 1.5;

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
        margin-bottom: 2rem;
    }
`;

const ContactInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`;

const InfoRow = styled.a`
    display: flex;
    align-items: center;
    gap: 1.5rem;
    font-size: clamp(1.2rem, 3vw, 2rem);
    font-weight: 600;
    color: ${({ theme }) => theme.text};
    text-decoration: none;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
    
    svg {
        color: ${({ theme }) => theme.colors.accent};
        font-size: 1.5rem;
    }

    &:hover {
        padding-left: 1.5rem;
        color: ${({ theme }) => theme.colors.accent};
        border-color: ${({ theme }) => theme.colors.accent};
    }
`;

// Form Styles
const FormWrapper = styled.div`
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 3rem; /* Reduced from 4rem */
    border-radius: 24px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 40px 100px rgba(0, 0, 0, 0.4);

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
        padding: 1.5rem;
    }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem; /* Tighter for mobile optimization */
`;

const FormGroup = styled.div`
    position: relative;
`;

const Label = styled.label`
    font-size: 0.75rem; /* Slightly smaller */
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${({ theme }) => theme.colors.accent};
    margin-bottom: 0.5rem;
    display: block;
    font-weight: 600;
`;

const Input = styled.input`
    width: 100%;
    padding: 0.75rem 0; /* Reduced */
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    color: ${({ theme }) => theme.text};
    font-size: 1.1rem; /* Smaller */
    font-family: inherit;
    transition: all 0.3s ease;
    
    &:focus {
        outline: none;
        border-color: ${({ theme }) => theme.colors.accent};
        padding-bottom: 1rem;
    }

    &::placeholder {
        color: rgba(255, 255, 255, 0.2);
    }
`;

const TextArea = styled.textarea`
    width: 100%;
    padding: 1rem 0;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    color: ${({ theme }) => theme.text};
    font-size: 1.25rem;
    font-family: inherit;
    transition: all 0.3s ease;
    resize: none;
    min-height: 120px;

    &:focus {
        outline: none;
        border-color: ${({ theme }) => theme.colors.accent};
        padding-bottom: 1.5rem;
    }

    &::placeholder {
        color: rgba(255, 255, 255, 0.2);
    }
`;

const SendButton = styled.button`
    align-self: flex-start;
    padding: 1.25rem 4rem;
    background: ${({ theme }) => theme.colors.accent};
    color: white;
    font-size: 1.1rem;
    font-weight: 700;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
    text-transform: uppercase;
    letter-spacing: 2px;
    box-shadow: 0 10px 30px rgba(225, 0, 255, 0.3);
    
    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 40px rgba(225, 0, 255, 0.4);
        padding: 1.25rem 4.5rem; /* Less aggressive expansion on mobile hover */
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
        padding: 1rem 3rem;
        font-size: 1rem;
        width: 100%; /* Full width on mobile for better accessibility */
        text-align: center;
    }

    &:active {
        transform: translateY(0);
    }
`;

const FooterBottom = styled.div`
    margin-top: 6rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    padding-top: 3rem;

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
        flex-direction: column-reverse;
        gap: 2rem;
        margin-top: 4rem;
        padding-top: 2rem;
        text-align: center;
    }
`;

const Copyright = styled.span`
    color: ${({ theme }) => theme.textSecondary};
    font-size: 0.9rem;
`;

const RocketLaunch = styled.button`
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.text};
    font-size: 2rem;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
    display: flex;
    align-items: center;
    justify-content: center;
    
    &:hover {
        color: ${({ theme }) => theme.colors.accent};
        transform: translateY(-10px) scale(1.2);
    }

    svg {
        filter: drop-shadow(0 0 10px ${({ theme }) => theme.colors.accent}40);
    }
`;

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0A${formData.message}`;
    window.location.href = `mailto:${socialLinks.email}?subject=${subject}&body=${body}`;
  };

  return (
    <SectionContainer id="contact">
      <ContentGrid>
        <Header>
          <BigTitle>
            Let's build <span>extraordinary</span> things.
          </BigTitle>
          <SubText>
            Have a project in mind? Looking for a developer to bring your vision to life? I'm currently available for freelance opportunities and collaborations.
          </SubText>

          <ContactInfo>
            <InfoRow href={`mailto:${socialLinks.email}`}>
              <FiMail /> {socialLinks.email} <FiArrowUpRight />
            </InfoRow>
          </ContactInfo>
        </Header>

        <FormWrapper>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Full Name</Label>
              <Input name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
            </FormGroup>
            <FormGroup>
              <Label>Email Address</Label>
              <Input name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
            </FormGroup>
            <FormGroup>
              <Label>Project Details</Label>
              <TextArea name="message" placeholder="Tell me about your vision..." value={formData.message} onChange={handleChange} required />
            </FormGroup>
            <SendButton type="submit">Start Conversation</SendButton>
          </Form>
        </FormWrapper>
      </ContentGrid>

      <FooterBottom>
        <Copyright>© 2024 Ali Raza. All Rights Reserved.</Copyright>
      </FooterBottom>
    </SectionContainer>
  );
};

export default Contact;
