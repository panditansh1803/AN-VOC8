import React from 'react';
import { TabId } from '../types';
import { TABS } from '../constants';
import { XIcon } from './common/Icons';

interface TabNavigationProps {
  activeTab: TabId;
  setActiveTab: (tabId: TabId) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const handleTabClick = (tabId: TabId) => {
    setActiveTab(tabId);
    setIsOpen(false); // Close nav on mobile after selection
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/60 z-30 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      ></div>

      <nav
        className={`flex flex-col w-64 bg-primary border-r border-secondary p-4 fixed lg:static inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex justify-between items-center mb-4 lg:hidden">
          <h2 className="text-lg font-bold text-light">Menu</h2>
          <button onClick={() => setIsOpen(false)} className="text-light hover:text-accent" aria-label="Close menu">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <ul>
          {TABS.map((tab) => (
            <li key={tab.id} className="mb-2">
              <button
                onClick={() => handleTabClick(tab.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-accent/20 text-accent font-semibold'
                    : 'text-dark-text hover:bg-secondary/50'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default TabNavigation;