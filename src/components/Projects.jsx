import React from 'react';
import styled from 'styled-components';
import { projects } from '../data/data';
import FunnyText from './FunnyText';
import { FiArrowUpRight } from 'react-icons/fi';

const SectionContainer = styled.section`
  padding: 100px 8%;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 80px 5%;
  }
`;

const SectionHeader = styled.div`
  margin-bottom: 4rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.lightGray};
  display: flex;
  align-items: baseline;
  gap: 2rem;
`;

const Title = styled.h2`
  font-size: clamp(3rem, 8vw, 6rem);
  color: ${({ theme }) => theme.text};
  line-height: 0.9;
`;

const ProjectList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProjectItem = styled.a`
  display: grid;
  grid-template-columns: 1fr 1.5fr 1fr auto;
  align-items: center;
  padding: 3rem 0;
  border-bottom: 1px solid rgba(125,125,125,0.1);
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  position: relative;
  transition: all 0.4s ease;
  cursor: none;

  &:hover {
    padding: 4rem 0; /* Expand on hover */
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);
    
    .arrow {
        transform: translate(5px, -5px);
        opacity: 1;
        color: ${({ theme }) => theme.colors.accent};
    }
    
    .client-info {
        opacity: 1;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    grid-template-columns: 1fr auto;
    gap: 1.5rem;
    
    .meta { display: none; }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2rem 0;
    
    .arrow {
        font-size: 2rem;
    }
  }
`;

const ProjectTitle = styled.h3`
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  margin: 0;
  line-height: 1;
`;

const MetaInfo = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 1rem;
  color: ${({ theme }) => theme.textSecondary};
  opacity: 0.6;
  transition: opacity 0.3s;
  
  span.highlight {
      color: ${({ theme }) => theme.colors.accent};
      font-weight: 600;
  }
`;

const TagList = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Tag = styled.span`
  padding: 0.2rem 0.6rem;
  border: 1px solid ${({ theme }) => theme.colors.gray};
  border-radius: 20px;
  font-size: 0.8rem;
  opacity: 0.7;
`;

const ArrowIcon = styled(FiArrowUpRight)`
  font-size: 3rem;
  opacity: 0.3;
  transition: all 0.3s ease;
`;

const Projects = () => {
  return (
    <SectionContainer id="projects">
      <SectionHeader>
        <Title><FunnyText text="Selected Works" /></Title>
        <span style={{ fontSize: '1.2rem' }}>(2023-24)</span>
      </SectionHeader>

      <ProjectList>
        {projects.map(project => (
          <ProjectItem key={project.id} href={project.link} target="_blank" className="project-item">
            <MetaInfo className="meta client-info">
              <span className="highlight"><FunnyText text={project.client} /></span>
              <span><FunnyText text={project.role} /></span>
            </MetaInfo>

            <ProjectTitle>
              <FunnyText text={project.title} />
            </ProjectTitle>

            <TagList className="meta">
              {project.tech.map(t => <Tag key={t}><FunnyText text={t} /></Tag>)}
            </TagList>

            <ArrowIcon className="arrow" />
          </ProjectItem>
        ))}
      </ProjectList>
    </SectionContainer>
  );
};

export default Projects;
