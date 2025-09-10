import React from 'react';
import { LogoIcon, MenuIcon } from './common/Icons';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const [isOnline, setIsOnline] = React.useState(true); // Mock status

  return (
    <header className="flex items-center justify-between p-4 bg-primary border-b border-secondary flex-shrink-0">
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1 -ml-1 text-light hover:text-accent transition-colors"
          aria-label="Open menu"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
        <LogoIcon className="h-8 w-8 text-accent" />
        <h1 className="text-xl font-bold text-light hidden sm:block">AN-VOC8</h1>
      </div>
      <div className="flex items-center space-x-2">
        <div className={`h-3 w-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className="text-sm text-dark-text">{isOnline ? 'System Online' : 'Offline Mode'}</span>
      </div>
    </header>
  );
};

export default Header;