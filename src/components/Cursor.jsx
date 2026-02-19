import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const CursorDot = styled.div.attrs(props => ({
    style: {
        transform: `translate(${props.x}px, ${props.y}px)`,
        width: props.size + 'px',
        height: props.size + 'px',
    }
}))`
  position: fixed;
  top: 0;
  left: 0;
  background-color: #fff; /* White in Difference mode = Invert */
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
              height 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
              transform 0.1s linear; /* Fast pos, smooth resize */
  will-change: width, height, transform;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const Cursor = () => {
    const [position, setPosition] = useState({ x: -100, y: -100 });

    useEffect(() => {
        const moveCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    const size = 20;

    // Center: x - radius
    return (
        <CursorDot
            x={position.x - (size / 2)}
            y={position.y - (size / 2)}
            size={size}
        />
    );
};

export default Cursor;
