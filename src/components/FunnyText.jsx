import React from 'react';
import styled from 'styled-components';

const TextWrapper = styled.span`
  display: inline-block;
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
`;

const FunnyText = ({ text }) => {
  return (
    <TextWrapper>
      {text}
    </TextWrapper>
  );
};

export default FunnyText;
