import React from 'react';
import styled from 'styled-components';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Card = styled.div`
  background: ${({ theme }) => theme.cardBg};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid ${({ theme }) => theme.border};

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.2);
    
    img {
        transform: scale(1.05);
    }
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 250px;
  overflow: hidden;
  background-color: ${({ $color }) => $color || '#e0e0e0'};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// Placeholder logic for images if not provided
const ProjectImage = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ $color }) => `linear-gradient(135deg, ${$color} 0%, #ffffff 100%)`};
  transition: transform 0.5s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 700;
  color: rgba(0,0,0,0.1);
  text-transform: uppercase;
`;

const Content = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const Title = styled.h3`
  font-size: 1.5rem;
  margin: 0;
  color: ${({ theme }) => theme.text};
`;

const Icons = styled.div`
  display: flex;
  gap: 1rem;
  
  a {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 1.25rem;
    transition: color 0.3s ease;
    
    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
  }
`;

const Description = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const TechStack = styled.div`
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Tag = styled.span`
  font-size: 0.75rem;
  font-family: monospace;
  color: ${({ theme }) => theme.colors.accent};
  background: rgba(92, 122, 234, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
`;

const ProjectCard = ({ project }) => {
  return (
    <Card>
      <ImageContainer $color={project.color}>
        {/* If actual images existed, we'd use <img src={project.image} /> */}
        <ProjectImage $color={project.color}>{project.title.substring(0, 2)}</ProjectImage>
      </ImageContainer>

      <Content>
        <Header>
          <Title>{project.title}</Title>
          <Icons>
            <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
              <FiExternalLink />
            </a>
            {/* Github link placeholder if needed */}
          </Icons>
        </Header>

        <Description>{project.description}</Description>

        <TechStack>
          {project.tech.map((t, idx) => (
            <Tag key={idx}>{t}</Tag>
          ))}
        </TechStack>
      </Content>
    </Card>
  );
};

export default ProjectCard;
