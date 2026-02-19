import React from 'react';
import styled from 'styled-components';
import { services } from '../data/data';
import FunnyText from './FunnyText';
import { FiCheck } from 'react-icons/fi';

const SectionContainer = styled.section`
  padding: 100px 8%;
  position: relative;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 80px 5%;
  }
`;

const SectionHeader = styled.div`
  margin-bottom: 4rem;
  border-bottom: 1px solid rgba(125,125,125,0.2);
  padding-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const Title = styled.h2`
  font-size: clamp(2rem, 5vw, 4rem);
  color: ${({ theme }) => theme.text};
  line-height: 1;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  max-width: 300px;
  font-size: 1rem;
  text-align: right;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    text-align: left;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const Card = styled.div`
  background: rgba(255,255,255,0.03);
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => theme.colors.lightGray};
  border-color: rgba(125,125,125, 0.1);
  padding: 3rem;
  border-radius: 4px; /* Sharp/Professional */
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 1.5rem;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-10px);
    background: rgba(255,255,255,0.05);
  }
`;

const CardHeader = styled.div`
  margin-bottom: 2rem;
`;

const Number = styled.span`
  font-size: 3rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.lightGray};
  opacity: 0.3;
  margin-bottom: 1rem;
  display: block;
`;

const ServiceTitle = styled.h3`
  font-size: 1.8rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 0.5rem;
`;

const Price = styled.div`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 600;
  margin-bottom: 1.5rem;
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.6;
  margin-bottom: 2rem;
  font-size: 1rem;
`;

const List = styled.ul`
  list-style: none;
  margin-top: auto; /* Push to bottom */
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 0.75rem;
  font-size: 0.95rem;

  svg {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Services = () => {
  return (
    <SectionContainer id="services">
      <SectionHeader>
        <Title>
          <FunnyText text="Expertise" />
        </Title>
        <Subtitle>
          <FunnyText text="Comprehensive solutions for complex digital challenges." />
        </Subtitle>
      </SectionHeader>

      <Grid>
        {services.map((s, i) => (
          <Card key={s.id}>
            <Number>{`0${i + 1}`}</Number>
            <CardHeader>
              <ServiceTitle><FunnyText text={s.title} /></ServiceTitle>
              <Price><FunnyText text={s.price} /></Price>
              <Desc><FunnyText text={s.description} /></Desc>
            </CardHeader>
            <List>
              {s.deliverables?.map((item, idx) => (
                <ListItem key={idx}>
                  <FiCheck /> <FunnyText text={item} />
                </ListItem>
              ))}
            </List>
          </Card>
        ))}
      </Grid>
    </SectionContainer>
  );
};

export default Services;
