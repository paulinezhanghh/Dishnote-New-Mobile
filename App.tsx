
import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import ChallengesScreen from './screens/ChallengesScreen';
import CreatePostScreen from './screens/CreatePostScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import type { NavItem, Challenge, User, Badge, Recipe } from './types';
import { mockChallenges, mockUsers } from './services/mockData';
import CreateChallengeScreen from './screens/CreateChallengeScreen';
import ChallengeDetailScreen from './screens/ChallengeDetailScreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>('Explore');
  const [previousTab, setPreviousTab] = useState<NavItem>('Explore');
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);
  const [joinedChallengeIds, setJoinedChallengeIds] = useState<string[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [toast, setToast] = useState<{ message: string; isVisible: boolean }>({ message: '', isVisible: false });
  const [currentUser, setCurrentUser] = useState<User>(mockUsers[0]);

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleChallengeCreated = (newChallenge: Challenge) => {
    setChallenges([newChallenge, ...challenges]);
    setActiveTab('Challenges');
  };

  const handleJoinChallenge = (challengeId: string) => {
    if (!joinedChallengeIds.includes(challengeId)) {
      setJoinedChallengeIds([...joinedChallengeIds, challengeId]);
      setChallenges(challenges.map(c =>
        c.id === challengeId ? { ...c, participants: c.participants + 1 } : c
      ));
    }
  };

  const handleLeaveChallenge = (challengeId: string) => {
    if (joinedChallengeIds.includes(challengeId)) {
      setJoinedChallengeIds(joinedChallengeIds.filter(id => id !== challengeId));
      setChallenges(challenges.map(c =>
        c.id === challengeId ? { ...c, participants: Math.max(0, c.participants - 1) } : c
      ));
    }
  };
  
  const handleSelectChallenge = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setActiveTab('ChallengeDetail');
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setPreviousTab(activeTab);
    setSelectedRecipe(recipe);
    setActiveTab('RecipeDetail');
  };

  const handleEarnBadge = (badge: Badge) => {
    // Check if user already has this badge (by name or ID) to avoid duplicates
    if (!currentUser.badges.some(b => b.name === badge.name)) {
        setCurrentUser({
            ...currentUser,
            badges: [badge, ...currentUser.badges]
        });
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'Explore':
        return <HomeScreen onSelectRecipe={handleSelectRecipe} />;
      case 'Challenges':
        return <ChallengesScreen
          challenges={challenges}
          setActiveTab={setActiveTab}
          joinedChallengeIds={joinedChallengeIds}
          onJoinChallenge={handleJoinChallenge}
          onLeaveChallenge={handleLeaveChallenge}
          onSelectChallenge={handleSelectChallenge}
          onInvite={() => showToast('Invite link copied to clipboard!')}
        />;
      case 'Create':
        return <CreatePostScreen setActiveTab={setActiveTab} />;
      case 'CreateChallenge':
        return <CreateChallengeScreen onChallengeCreated={handleChallengeCreated} onCancel={() => setActiveTab('Challenges')} />;
      case 'ChallengeDetail':
        return selectedChallenge && <ChallengeDetailScreen
            challenge={selectedChallenge}
            onBack={() => setActiveTab('Challenges')}
            isJoined={joinedChallengeIds.includes(selectedChallenge.id)}
            onJoinChallenge={() => handleJoinChallenge(selectedChallenge.id)}
            onLeaveChallenge={() => handleLeaveChallenge(selectedChallenge.id)}
            onInvite={() => showToast('Invite link copied to clipboard!')}
            onEarnBadge={handleEarnBadge}
            onSelectRecipe={handleSelectRecipe}
        />;
      case 'RecipeDetail':
        return selectedRecipe && <RecipeDetailScreen
            recipe={selectedRecipe}
            onBack={() => setActiveTab(previousTab)}
        />;
      case 'Notifications':
        return <NotificationsScreen />;
      case 'Profile':
        return <ProfileScreen 
          user={currentUser}
          challenges={challenges} 
          joinedChallengeIds={joinedChallengeIds} 
          onSelectChallenge={handleSelectChallenge}
        />;
      default:
        return <HomeScreen />;
    }
  };

  const showBottomNav = activeTab !== 'CreateChallenge' && activeTab !== 'ChallengeDetail' && activeTab !== 'RecipeDetail';

  return (
    <div className="bg-gray-50 h-full font-sans text-gray-800">
      <div className={`main-content container mx-auto max-w-lg h-full overflow-y-auto ${showBottomNav ? 'pb-24' : ''}`}>
        <main>{renderScreen()}</main>
      </div>
      {showBottomNav && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />}
      <Toast message={toast.message} isVisible={toast.isVisible} onClose={hideToast} />
    </div>
  );
};

export default App;