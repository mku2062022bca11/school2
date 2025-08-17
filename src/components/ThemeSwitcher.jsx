import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeSwitcher = () => {
  const { currentTheme, switchTheme } = useTheme();

  const themes = [
    { name: 'blue', color: 'bg-blue-500', label: 'Blue Theme' },
    { name: 'green', color: 'bg-green-500', label: 'Green Theme' },
    { name: 'purple', color: 'bg-purple-500', label: 'Purple Theme' },
    { name: 'red', color: 'bg-red-500', label: 'Red Theme' }
  ];

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-600 mr-2">Theme:</span>
      {themes.map((theme) => (
        <button
          key={theme.name}
          onClick={() => switchTheme(theme.name)}
          className={`w-6 h-6 rounded-full transition-all duration-200 ${theme.color} ${
            currentTheme === theme.name 
              ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' 
              : 'hover:scale-105'
          }`}
          title={theme.label}
        />
      ))}
    </div>
  );
};

export default ThemeSwitcher;