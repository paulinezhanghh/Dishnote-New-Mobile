import React, { useState } from 'react';
import { mockRecipes } from '../services/mockData';
import type { Recipe, Challenge, User } from '../types';
import RecipeGridItem from '../components/RecipeGridItem';

const JoinedChallengeItem: React.FC<{ challenge: Challenge; onClick: () => void }> = ({ challenge, onClick }) => (
    <div onClick={onClick} className="flex items-center p-3 bg-white rounded-xl shadow-sm cursor-pointer hover:bg-gray-50 transition">
        <div className="relative flex-shrink-0">
            <img src={challenge.imageUrl} alt={challenge.title} className="w-16 h-16 object-cover rounded-lg" />
            {challenge.isPrivate && (
                <span className="absolute top-0 left-0 bg-black/50 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-tl-lg rounded-br-lg backdrop-blur-sm">
                    PRIVATE
                </span>
            )}
        </div>
        <div className="ml-4 flex-grow min-w-0">
            <p className="font-bold text-sm text-gray-800 truncate">{challenge.title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{challenge.timeFrame}</p>
        </div>
         <span className="text-xs font-semibold text-gray-500 whitespace-nowrap flex-shrink-0">{challenge.participants} members</span>
    </div>
);


interface ProfileScreenProps {
    user: User;
    challenges: Challenge[];
    joinedChallengeIds: string[];
    onSelectChallenge: (challenge: Challenge) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, challenges, joinedChallengeIds, onSelectChallenge }) => {
    const [activeTab, setActiveTab] = useState<'recipes' | 'challenges' | 'badges'>('recipes');
    const currentUser = user;

    const renderContent = () => {
        switch (activeTab) {
            case 'recipes':
                const createdRecipes = mockRecipes.filter(r => r.user.id === currentUser.id);
                const collectedRecipes = mockRecipes.filter(r => r.isBookmarked);

                return (
                    <div className="p-1 space-y-6">
                        <div>
                            <h3 className="font-bold text-lg px-3 mb-2 text-gray-800">Created</h3>
                            {createdRecipes.length > 0 ? (
                                <div className="grid grid-cols-3 gap-1">
                                    {createdRecipes.map(recipe => (
                                        <RecipeGridItem key={recipe.id} recipe={recipe} />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 px-3 text-sm">No recipes created yet.</p>
                            )}
                        </div>

                        <div>
                            <h3 className="font-bold text-lg px-3 mb-2 text-gray-800">Collected</h3>
                            {collectedRecipes.length > 0 ? (
                                <div className="grid grid-cols-3 gap-1">
                                    {collectedRecipes.map(recipe => (
                                        <RecipeGridItem key={recipe.id} recipe={recipe} />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 px-3 text-sm">No recipes collected yet.</p>
                            )}
                        </div>
                    </div>
                );
            case 'challenges':
                 {
                    const createdChallenges = challenges.filter(c => c.creator.id === currentUser.id);
                    const joinedChallenges = challenges.filter(c => joinedChallengeIds.includes(c.id));
                    
                    return (
                        <div className="space-y-6 p-4">
                            <div>
                                <h3 className="font-bold text-lg mb-3 text-gray-800">Created</h3>
                                {createdChallenges.length > 0 ? (
                                    <div className="space-y-3">
                                        {createdChallenges.map(challenge => (
                                            <JoinedChallengeItem 
                                                key={challenge.id} 
                                                challenge={challenge} 
                                                onClick={() => onSelectChallenge(challenge)}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-sm">No challenges created yet.</p>
                                )}
                            </div>

                            <div>
                                <h3 className="font-bold text-lg mb-3 text-gray-800">Joined</h3>
                                {joinedChallenges.length > 0 ? (
                                    <div className="space-y-3">
                                        {joinedChallenges.map(challenge => (
                                            <JoinedChallengeItem 
                                                key={challenge.id} 
                                                challenge={challenge} 
                                                onClick={() => onSelectChallenge(challenge)}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-sm">You haven't joined any challenges yet.</p>
                                )}
                            </div>
                        </div>
                    );
                }
            case 'badges':
                 return (
                    <div className="p-4 grid grid-cols-2 gap-4">
                        {currentUser.badges.length > 0 ? (
                            currentUser.badges.map(badge => (
                                <div key={badge.id} className="flex flex-col items-center p-5 bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-sm border border-orange-100 text-center transform transition hover:scale-105 hover:shadow-md">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-inner mb-3 text-4xl border border-orange-100">
                                        {badge.icon}
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-1">{badge.name}</h4>
                                    <p className="text-xs text-gray-500 leading-tight mb-3 px-2">{badge.description}</p>
                                    <div className="mt-auto">
                                        <span className="inline-block bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded-full">
                                            {badge.dateEarned}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-2 text-center p-8 text-gray-500">
                                <p>No badges earned yet.</p>
                                <p className="text-sm mt-2">Complete challenges to earn badges!</p>
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    }

    return (
        <div>
            <div className="p-4 pt-10 bg-white">
                <div className="flex items-center space-x-4">
                    <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-20 h-20 rounded-full object-cover" />
                    <div>
                        <h1 className="text-2xl font-bold">{currentUser.name}</h1>
                        <p className="text-gray-500">Passionate Home Cook</p>
                    </div>
                </div>
                <div className="flex justify-around text-center my-4 py-2 border-t border-b border-gray-200">
                    <div>
                        <p className="font-bold text-lg">{currentUser.recipesCount}</p>
                        <p className="text-sm text-gray-500">Recipes</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">{currentUser.followersCount}</p>
                        <p className="text-sm text-gray-500">Followers</p>
                    </div>
                     <div>
                        <p className="font-bold text-lg">{currentUser.followingCount}</p>
                        <p className="text-sm text-gray-500">Following</p>
                    </div>
                </div>
                 <button className="w-full bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition">
                    Edit Profile
                </button>
            </div>
            
             <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
                <nav className="-mb-px flex justify-around" aria-label="Tabs">
                    <button onClick={() => setActiveTab('recipes')} className={`w-full py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === 'recipes' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Recipes
                    </button>
                    <button onClick={() => setActiveTab('challenges')} className={`w-full py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === 'challenges' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Challenges
                    </button>
                    <button onClick={() => setActiveTab('badges')} className={`w-full py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === 'badges' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Badges
                    </button>
                </nav>
            </div>

            <div>
                {renderContent()}
            </div>
        </div>
    );
};

export default ProfileScreen;