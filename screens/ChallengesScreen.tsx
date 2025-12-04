
import React, { useState } from 'react';
import { mockUsers } from '../services/mockData';
import type { Challenge, NavItem, DifficultyLevel } from '../types';

interface ChallengeCardProps {
    challenge: Challenge;
    isJoined: boolean;
    onJoin: () => void;
    onLeave: () => void;
    onSelect: () => void;
    onInvite: () => void;
}

const getDifficultyColor = (level: DifficultyLevel) => {
    switch (level) {
        case 'Beginner': return 'bg-green-100 text-green-800';
        case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
        case 'Advanced': return 'bg-red-100 text-red-800';
        case 'Seasonal': return 'bg-purple-100 text-purple-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, isJoined, onJoin, onLeave, onSelect, onInvite }) => (
    <div onClick={onSelect} className="bg-white rounded-xl shadow-md overflow-hidden mb-6 cursor-pointer hover:shadow-lg transition-shadow relative">
        <div className="relative">
            <img className="w-full h-32 object-cover" src={challenge.imageUrl} alt={challenge.title} />
            <div className="absolute top-2 right-2">
                 <span className={`px-2 py-1 rounded-lg text-xs font-bold shadow-sm ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty}
                </span>
            </div>
        </div>
        <div className="p-4">
            <h3 className="text-lg font-bold">{challenge.title}</h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{challenge.description}</p>
            <div className="flex items-center justify-between mt-4">
                <div className="flex items-center -space-x-2">
                    {mockUsers.slice(0,3).map(user => (
                        <img key={user.id} className="h-8 w-8 rounded-full object-cover border-2 border-white" src={user.avatarUrl} alt={user.name} />
                    ))}
                    {challenge.participants > 3 && (
                      <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600 border-2 border-white">
                        +{challenge.participants - 3}
                      </div>
                    )}
                </div>
                {challenge.creator.id === mockUsers[0].id ? (
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onInvite();
                        }}
                        className="font-bold py-2 px-4 rounded-full text-sm transition bg-blue-500 text-white hover:bg-blue-600"
                    >
                        Invite
                    </button>
                ) : (
                 <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        if (isJoined) {
                            onLeave();
                        } else {
                            onJoin();
                        }
                    }}
                    className={`font-bold py-2 px-4 rounded-full text-sm transition ${
                        isJoined 
                        ? 'bg-white border-2 border-orange-500 text-orange-500 hover:bg-orange-50' 
                        : 'bg-orange-500 text-white hover:bg-orange-600'
                    }`}
                 >
                    {isJoined ? 'Joined' : 'Join'}
                </button>
                )}
            </div>
             <p className="text-xs text-gray-500 mt-3 text-right">{challenge.timeFrame}</p>
        </div>
    </div>
);

interface ChallengesScreenProps {
    challenges: Challenge[];
    setActiveTab: (tab: NavItem) => void;
    joinedChallengeIds: string[];
    onJoinChallenge: (challengeId: string) => void;
    onLeaveChallenge: (challengeId: string) => void;
    onSelectChallenge: (challenge: Challenge) => void;
    onInvite: () => void;
}

type FilterType = 'All' | DifficultyLevel;

const ChallengesScreen: React.FC<ChallengesScreenProps> = ({ challenges, setActiveTab, joinedChallengeIds, onJoinChallenge, onLeaveChallenge, onSelectChallenge, onInvite }) => {
    const [filter, setFilter] = useState<FilterType>('All');

    const seasonalChallenge = challenges.find(c => c.id === 'c_xmas');
    const otherChallenges = challenges.filter(c => c.id !== 'c_xmas');

    const filteredChallenges = otherChallenges.filter(challenge => 
        !challenge.isPrivate && (filter === 'All' || challenge.difficulty === filter)
    );

    return (
        <div className="p-4 pt-10">
            <header className="py-4">
                <h1 className="text-3xl font-bold text-gray-900">Cooking Challenges</h1>
                <p className="text-gray-500">Join a challenge or create your own!</p>
            </header>

            {/* Seasonal Banner */}
            {seasonalChallenge && (
                <div 
                    onClick={() => onSelectChallenge(seasonalChallenge)}
                    className="mb-8 relative rounded-2xl overflow-hidden shadow-xl cursor-pointer group"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                    <img 
                        src={seasonalChallenge.imageUrl} 
                        alt={seasonalChallenge.title} 
                        className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 z-20">
                        <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            🎄 Seasonal Special
                        </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5 z-20 text-white">
                        <h2 className="text-2xl font-bold mb-1">{seasonalChallenge.title}</h2>
                        <p className="text-sm text-gray-200 line-clamp-1 mb-3">{seasonalChallenge.description}</p>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-xs font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">
                                <span>Ends Dec 25</span>
                            </div>
                            <span className="bg-white text-red-600 text-xs font-bold px-4 py-2 rounded-lg shadow-sm group-hover:bg-red-50 transition-colors">
                                Join Now
                            </span>
                        </div>
                    </div>
                </div>
            )}
            
            <div className="my-4">
                 <button 
                    onClick={() => setActiveTab('CreateChallenge')}
                    className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-xl hover:bg-orange-600 transition flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    <span>Create a New Challenge</span>
                </button>
            </div>

            <div className="flex w-full mb-6 border-b border-gray-200">
                {(['All', 'Beginner', 'Intermediate', 'Advanced'] as FilterType[]).map((level) => (
                     <button
                        key={level}
                        onClick={() => setFilter(level)}
                        className={`${level === 'All' ? 'px-6' : 'flex-1'} py-3 text-xs font-semibold transition-colors border-b-2 ${
                            filter === level
                                ? 'border-orange-500 text-orange-600'
                                : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
                        }`}
                    >
                        {level}
                    </button>
                ))}
            </div>

            <div>
                {filteredChallenges.length > 0 ? (
                    filteredChallenges.map(challenge => (
                        <ChallengeCard 
                            key={challenge.id} 
                            challenge={challenge} 
                            isJoined={joinedChallengeIds.includes(challenge.id)}
                            onJoin={() => onJoinChallenge(challenge.id)}
                            onLeave={() => onLeaveChallenge(challenge.id)}
                            onSelect={() => onSelectChallenge(challenge)}
                            onInvite={onInvite}
                        />
                    ))
                ) : (
                    <div className="text-center py-12">
                        <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                             <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        </div>
                        <p className="text-gray-500 font-medium">No {filter !== 'All' ? filter.toLowerCase() : ''} challenges found.</p>
                        <button onClick={() => setFilter('All')} className="text-orange-500 text-sm font-semibold mt-2 hover:underline">View all challenges</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChallengesScreen;