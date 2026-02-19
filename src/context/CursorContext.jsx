import React, { createContext, useState, useContext } from 'react';

const CursorContext = createContext({
    cursorType: 'default',
    setCursorType: () => { },
    hoveredElement: null,
    setHoveredElement: () => { },
});

export const CursorProvider = ({ children }) => {
    const [cursorType, setCursorType] = useState('default'); // default, text, button, hidden
    const [hoveredElement, setHoveredElement] = useState(null); // stores rect info if needed, or just boolean

    return (
        <CursorContext.Provider value={{ cursorType, setCursorType, hoveredElement, setHoveredElement }}>
            {children}
        </CursorContext.Provider>
    );
};

export const useCursor = () => useContext(CursorContext);
