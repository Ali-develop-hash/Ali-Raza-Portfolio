import React from 'react';
import styled from 'styled-components';
import { education, skills } from '../data/data';
import FunnyText from './FunnyText';
import { FiCpu, FiCode, FiBookOpen } from 'react-icons/fi';

const SectionContainer = styled.section`
  padding: 100px 8%;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 80px 5%;
  }
`;

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto auto;
  gap: 1.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const BentoBox = styled.div`
  background: rgba(20,20,30,0.6);
  backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.lightGray};
  border-color: rgba(125,125,125, 0.1);
  padding: 2rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 1.25rem;
  }
  
  &:hover {
      transform: translateY(-5px);
      border-color: ${({ theme }) => theme.colors.accent}40;
  }
`;

// Large Bio Box
const BioBox = styled(BentoBox)`
  grid-column: span 2;
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-column: span 1;
  }
`;

const SectionTitle = styled.h2`
    font-size: clamp(2rem, 8vw, 3rem);
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.text};
`;

const BioText = styled.div`
    font-size: 1.2rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.textSecondary};
`;

// Skills Box
const SkillsBox = styled(BentoBox)`
  grid-column: span 1;
  grid-row: span 2;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    grid-column: span 1;
    grid-row: span 1;
  }
`;

const BoxHeader = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.text};
    border-bottom: 1px solid rgba(125,125,125,0.2);
    padding-bottom: 0.5rem;
`;

const SkillList = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
`;

const SkillTag = styled.span`
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
    background: ${({ theme }) => theme.colors.accent}15; /* 15% opacity */
    color: ${({ theme }) => theme.colors.accent};
    border-radius: 4px;
    font-weight: 500;
`;

// Education Box
const EduBox = styled(BentoBox)`
  grid-column: span 1;
`;

// Learning/Updates Box
const UpdateBox = styled(BentoBox)`
  grid-column: span 2;
  background: ${({ theme }) => theme.colors.accent};
  color: #fff; /* Always white text on accent */
  justify-content: center;
  align-items: center;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-column: span 1;
  }
`;

const ProfileBadge = styled(BentoBox)`
  grid-column: span 1;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 1rem;

  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.colors.accent};
    padding: 4px;
    overflow: hidden;
    flex-shrink: 0;
  }

  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  h4 { 
    font-size: 1.2rem; 
    margin: 0;
    .first-name { color: ${({ theme }) => theme.colors.accent}; }
    .last-name { color: ${({ theme }) => theme.textSecondary}; }
  }
  p { font-size: 0.8rem; opacity: 0.6; margin: 0; }
`;

const BigStat = styled.div`
    font-size: 4rem;
    font-weight: 900;
    line-height: 1;
`;

const About = () => {
  return (
    <SectionContainer id="about">
      <BentoGrid>
        <BioBox>
          <SectionTitle><FunnyText text="About Me" /></SectionTitle>
          <BioText>
            <FunnyText text="I am a Software Engineer and Creative Developer. I don't just write code; I architect digital realities. My work bridges the gap between functional engineering and artistic expression." />
          </BioText>
        </BioBox>

        <ProfileBadge>
          <div className="avatar">
            <img src="/profile.png" alt="Ali Raza" />
          </div>
          <div>
            <h4>
              <span className="first-name"><FunnyText text="Ali" /></span>{' '}
              <span className="last-name"><FunnyText text="Raza" /></span>
            </h4>
            <p>Software Engineer</p>
          </div>
        </ProfileBadge>

        <SkillsBox>
          <BoxHeader><FiCode /> <FunnyText text="Tech Stack" /></BoxHeader>
          <SkillList>
            {skills.frontend.map(s => <SkillTag key={s}><FunnyText text={s} /></SkillTag>)}
            {skills.backend.map(s => <SkillTag key={s}><FunnyText text={s} /></SkillTag>)}
          </SkillList>
        </SkillsBox>

        <EduBox>
          <BoxHeader><FiBookOpen /> <FunnyText text="Education" /></BoxHeader>
          {education.map(edu => (
            <div key={edu.id}>
              <h4 style={{ marginBottom: '5px' }}><FunnyText text={edu.degree} /></h4>
              <p style={{ fontSize: '0.9rem', opacity: 0.7 }}><FunnyText text={edu.school} /></p>
              <p style={{ fontSize: '0.8rem', opacity: 0.5 }}><FunnyText text={edu.year} /></p>
            </div>
          ))}
        </EduBox>

        <EduBox>
          <BoxHeader><FiCpu /> <FunnyText text="Tools" /></BoxHeader>
          <SkillList>
            {skills.tools.map(s => <SkillTag key={s} style={{ background: 'rgba(125,125,125,0.1)', color: 'inherit' }}><FunnyText text={s} /></SkillTag>)}
          </SkillList>
        </EduBox>

        <UpdateBox>
          <div style={{ color: '#fff' }}> {/* Override theme text color */}
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Currently Exploring</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              <FunnyText text="Full Stack Development" />
            </div>
          </div>
        </UpdateBox>

      </BentoGrid>
    </SectionContainer>
  );
};

export default About;
