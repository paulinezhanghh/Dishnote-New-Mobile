
import React from 'react';
import type { NavItem } from '../types';

interface BottomNavProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
}

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
  </svg>
);

const TrophyIcon = ({ active }: { active: boolean }) => (
    <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 21h8" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 17v4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4h10" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 4v8a5 5 0 0 1 -10 0V4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    </svg>
);


const PlusCircleIcon = () => (
    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd"></path>
    </svg>
);

const BellIcon = ({ active }: { active: boolean }) => (
    <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
    </svg>
);

const UserCircleIcon = ({ active }: { active: boolean }) => (
    <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
);


const NavButton: React.FC<{
    label: NavItem;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center w-full pt-2">
        {icon}
        <span className={`text-xs mt-1 ${isActive ? 'text-orange-500' : 'text-gray-500'}`}>{label}</span>
    </button>
);


const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] pb-10">
            <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
                <NavButton label="Explore" icon={<HomeIcon active={activeTab === 'Explore'} />} isActive={activeTab === 'Explore'} onClick={() => setActiveTab('Explore')} />
                <NavButton label="Challenges" icon={<TrophyIcon active={activeTab === 'Challenges'} />} isActive={activeTab === 'Challenges'} onClick={() => setActiveTab('Challenges')} />
                
                <button onClick={() => setActiveTab('Create')} className="bg-orange-500 rounded-full p-2 -mt-8 shadow-lg shadow-orange-500/50">
                    <PlusCircleIcon />
                </button>

                <NavButton label="Notifications" icon={<BellIcon active={activeTab === 'Notifications'} />} isActive={activeTab === 'Notifications'} onClick={() => setActiveTab('Notifications')} />
                <NavButton label="Profile" icon={<UserCircleIcon active={activeTab === 'Profile'} />} isActive={activeTab === 'Profile'} onClick={() => setActiveTab('Profile')} />
            </div>
        </div>
    );
};

export default BottomNav;
