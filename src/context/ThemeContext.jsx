import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const themes = {
  blue: 'theme-blue',
  green: 'theme-green',
  purple: 'theme-purple',
  red: 'theme-red'
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('blue');

  const switchTheme = (theme) => {
    setCurrentTheme(theme);
    document.documentElement.className = themes[theme];
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, switchTheme, themes }}>
      <div className={themes[currentTheme]}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};