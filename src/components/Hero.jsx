import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import FunnyText from './FunnyText';
import { heroStats } from '../data/data';
import { FiArrowDown, FiArrowRight } from 'react-icons/fi';

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(2deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const HeroContainer = styled.section`
  min-height: 100vh;
  width: 100%;
  padding: 120px 8% 50px 8%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 100px 5% 50px 5%;
    justify-content: center;
    gap: 3rem;
  }
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  align-items: center;
  gap: 4rem;
  margin-top: 5vh;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: flex;
    flex-direction: column;
    text-align: center;
    gap: 2rem; /* Reduced from 3rem */
  }
`;

const TextSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    order: 2; /* Below Image */
  }
`;

const Headline = styled.h1`
  font-size: clamp(3.5rem, 10vw, 8.5rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: ${({ theme }) => theme.colors.accent};
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease forwards 0.3s;
  
  .raza-text {
    display: block;
    color: ${({ theme }) => theme.textSecondary};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    font-size: clamp(2.5rem, 12vw, 5rem); /* Scaled down for better narrow screen fit */
  }
`;

const ImageSection = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  animation: ${fadeInUp} 1s ease forwards 0.2s;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    order: 1; /* First element after Nav on mobile */
  }

  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    border: 1px solid ${({ theme }) => theme.colors.accent};
    border-radius: 50%;
    animation: ${float} 8s ease-in-out infinite;
    opacity: 0.3;
    z-index: -1;
  }
`;

const HeroImage = styled.img`
  width: 100%;
  max-width: 450px;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 30px 60px rgba(0,0,0,0.5);
  animation: ${float} 6s ease-in-out infinite;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-width: 250px;
  }
`;

const SubContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease forwards 0.6s;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    align-items: center;
  }
`;

const BioText = styled.div`
  font-size: 1.2rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.textSecondary};
  max-width: 450px;
  border-left: 2px solid ${({ theme }) => theme.colors.accent};
  padding-left: 1.5rem;
  text-align: left;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    border-left: none;
    border-top: 1px solid ${({ theme }) => theme.colors.accent};
    padding-left: 0;
    padding-top: 1rem;
    text-align: center;
  }
`;

const CTAButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  border-bottom: 2px solid ${({ theme }) => theme.colors.accent};
  padding-bottom: 5px;
  width: fit-content;
  transition: all 0.3s ease;
  
  &:hover {
    gap: 1.5rem;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const StatsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid ${({ theme }) => theme.colors.lightGray};
  border-color: rgba(125,125,125, 0.2);
  padding-top: 2rem;
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease forwards 0.9s;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-wrap: wrap;
    gap: 2rem;
    justify-content: center;
    text-align: center;
  }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatValue = styled.span`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 1.8rem; /* Further reduced for small screens */
  }
`;

const StatLabel = styled.span`
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.textSecondary};
`;

const ScrollHint = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const Counter = ({ value }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/\D/g, '')) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    let startTime;
    const duration = 2000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easing = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easing * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(animate);
    }, 1000);

    return () => clearTimeout(timer);
  }, [target]);

  return <>{count}{suffix}</>;
};

const Hero = () => {
  return (
    <HeroContainer id="hero">
      <MainContent>
        <TextSection>
          <Headline>
            <FunnyText text="Ali" />
            <span className="raza-text"><FunnyText text="Raza" /></span>
          </Headline>

          <SubContent>
            <BioText>
              <FunnyText text="I craft digital experiences that merge art with code. Focusing on interaction, performance, and scalability." />
            </BioText>
            <CTAButton href="#projects">
              See My Work <FiArrowRight />
            </CTAButton>
          </SubContent>
        </TextSection>

        <ImageSection>
          <HeroImage src="/profile.png" alt="Ali Raza" />
        </ImageSection>
      </MainContent>

      <StatsBar>
        {heroStats.map((stat, idx) => (
          <StatItem key={idx}>
            <StatValue>
              <Counter value={stat.value} />
            </StatValue>
            <StatLabel><FunnyText text={stat.label} /></StatLabel>
          </StatItem>
        ))}
        <ScrollHint>
          Ali Raza
        </ScrollHint>
      </StatsBar>
    </HeroContainer>
  );
};

export default Hero;
