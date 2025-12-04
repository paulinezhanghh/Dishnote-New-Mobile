
import React, { useState, useRef, useEffect } from 'react';
import type { Challenge, DifficultyLevel, Recipe, Comment, Badge } from '../types';
import { mockRecipes, mockUsers, mockChallengeComments } from '../services/mockData';
import RecipeGridItem from '../components/RecipeGridItem';

interface ChallengeDetailScreenProps {
    challenge: Challenge;
    onBack: () => void;
    isJoined: boolean;
    onJoinChallenge: () => void;
    onLeaveChallenge: () => void;
    onInvite: () => void;
    onEarnBadge: (badge: Badge) => void;
    onSelectRecipe: (recipe: Recipe) => void;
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

const ChallengeDetailScreen: React.FC<ChallengeDetailScreenProps> = ({ challenge, onBack, isJoined, onJoinChallenge, onLeaveChallenge, onInvite, onEarnBadge, onSelectRecipe }) => {
    const [activeTab, setActiveTab] = useState<'submissions' | 'discussion'>('submissions');
    
    const getInitialSubmissions = () => {
        if (challenge.id === 'c_xmas') {
            return mockRecipes.filter(r => 
                r.title === 'Gingerbread Cookies' || 
                r.title === 'Yule Log Cake' || 
                r.title === 'Peppermint Bark' ||
                r.title === 'Christmas Brownies' ||
                r.title === 'Cookie Tree Stacks' ||
                r.title === 'Christmas Dirt Cups' ||
                r.title === 'Coconut Snowmen'
            );
        }
        if (challenge.title === 'Homemade Noodles') {
             return mockRecipes.filter(r => 
                r.title.toLowerCase().includes('noodle') || 
                r.title.toLowerCase().includes('ramen') || 
                r.title.toLowerCase().includes('pad thai')
            );
        }
        // Default behavior for other challenges
        return mockRecipes.slice(0, 5);
    };

    const [submissions, setSubmissions] = useState<Recipe[]>(getInitialSubmissions().filter(r => r.user.id !== mockUsers[0].id));
    const [comments, setComments] = useState<Comment[]>(mockChallengeComments);
    const [chatInput, setChatInput] = useState('');
    
    // Upload Modal State
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [uploadImage, setUploadImage] = useState<string | null>(null);
    const [uploadTitle, setUploadTitle] = useState('');
    const [showReward, setShowReward] = useState(false);

    const commentsEndRef = useRef<HTMLDivElement>(null);

    const hasSubmitted = submissions.some(s => s.user.id === mockUsers[0].id);

    const scrollToBottom = () => {
        commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (activeTab === 'discussion') {
            scrollToBottom();
        }
    }, [comments, activeTab]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        const newComment: Comment = {
            id: `cm${Date.now()}`,
            user: mockUsers[0], // Current User
            text: chatInput,
            timestamp: 'Just now'
        };

        setComments([...comments, newComment]);
        setChatInput('');
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setUploadImage(event.target?.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handleUploadSubmission = (e: React.FormEvent) => {
        e.preventDefault();
        if (!uploadImage || !uploadTitle) return;

        const newSubmission: Recipe = {
            id: `sub${Date.now()}`,
            user: mockUsers[0],
            imageUrl: uploadImage,
            title: uploadTitle,
            ingredients: [],
            steps: [],
            calories: 0,
            nutrients: '',
            likes: 0,
            commentsCount: 0,
            isBookmarked: false,
            timestamp: 'Just now'
        };

        setSubmissions([newSubmission, ...submissions]);
        setUploadImage(null);
        setUploadTitle('');
        setShowUploadModal(false);
        setActiveTab('submissions');
        setShowReward(true);
        
        // Award Badge
        onEarnBadge({
            id: `b_${Date.now()}`,
            name: "Chef's Kiss",
            description: `Completed the ${challenge.title} challenge`,
            icon: '👨‍🍳',
            dateEarned: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="bg-gray-50 min-h-full flex flex-col relative">
            <header className="p-4 pt-10 flex items-center sticky top-0 bg-gray-50/95 backdrop-blur-sm z-20 shadow-sm">
                <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-gray-200">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <h1 className="text-xl font-bold text-gray-900 truncate flex-1">{challenge.title}</h1>
            </header>
            
            <div className="flex-1 overflow-y-auto pb-20">
                <div className="bg-white">
                    <img src={challenge.imageUrl} alt={challenge.title} className="w-full h-48 object-cover" />
                    
                    <div className="p-4">
                        <div className="flex items-start justify-between">
                            <h2 className="text-2xl font-bold text-gray-900">{challenge.title}</h2>
                            <span className={`px-2 py-1 rounded-lg text-xs font-bold whitespace-nowrap ml-2 ${getDifficultyColor(challenge.difficulty)}`}>
                                {challenge.difficulty}
                            </span>
                        </div>
                    
                        <div className="flex items-center my-3">
                            <img src={challenge.creator.avatarUrl} alt={challenge.creator.name} className="w-8 h-8 rounded-full object-cover" />
                            <div className="ml-2">
                                <p className="text-sm font-semibold text-gray-800">{challenge.creator.name}</p>
                            </div>
                        </div>
                        
                        <div className="flex justify-around text-center my-4 py-3 bg-gray-50 rounded-xl">
                            <div>
                                <p className="font-bold text-lg">{challenge.participants}</p>
                                <p className="text-xs text-gray-500">Participants</p>
                            </div>
                            <div>
                                <p className="font-bold text-lg">{challenge.timeFrame}</p>
                                <p className="text-xs text-gray-500">Time Left</p>
                            </div>
                        </div>

                        <p className="text-gray-600 text-sm">{challenge.description}</p>
                        
                        {challenge.creator.id === mockUsers[0].id ? (
                            <button 
                                onClick={onInvite}
                                className="w-full font-bold py-3 px-4 rounded-xl mt-6 bg-blue-500 text-white hover:bg-blue-600 transition shadow-md flex items-center justify-center space-x-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
                                <span>Invite Friends</span>
                            </button>
                        ) : !isJoined ? (
                             <button 
                                onClick={onJoinChallenge}
                                className="w-full font-bold py-3 px-4 rounded-xl mt-6 bg-orange-500 text-white hover:bg-orange-600 transition shadow-md"
                            >
                                Join Challenge
                            </button>
                        ) : (
                            <div className="flex flex-col mt-6">
                                <div className="flex items-center justify-center space-x-2 bg-green-50 text-green-700 py-3 rounded-xl border border-green-200">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    <span className="font-semibold text-sm">You've joined this challenge!</span>
                                </div>
                                <button 
                                    onClick={onLeaveChallenge}
                                    className="self-center mt-3 text-sm text-gray-400 hover:text-red-500 font-medium transition"
                                >
                                    Leave Challenge
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="sticky top-0 bg-white z-10 border-b border-gray-200 mt-2">
                    <div className="flex">
                        <button 
                            onClick={() => setActiveTab('submissions')}
                            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'submissions' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500'}`}
                        >
                            Submissions
                        </button>
                        <button 
                            onClick={() => setActiveTab('discussion')}
                            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'discussion' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500'}`}
                        >
                            Discussion
                        </button>
                    </div>
                </div>
                
                <div className="min-h-[300px] bg-gray-50">
                    {activeTab === 'submissions' ? (
                        <div className="p-4">
                            {isJoined && (
                                !hasSubmitted ? (
                                    <button 
                                        onClick={() => setShowUploadModal(true)}
                                        className="w-full mb-4 border-2 border-dashed border-orange-300 bg-orange-50 text-orange-600 font-bold py-3 rounded-xl hover:bg-orange-100 transition flex items-center justify-center space-x-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                        <span>Submit Your Entry</span>
                                    </button>
                                ) : (
                                    <div className="w-full mb-4 bg-green-50 text-green-700 font-bold py-3 rounded-xl border border-green-200 flex items-center justify-center space-x-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                        <span>Challenge Completed! View your entry below.</span>
                                    </div>
                                )
                            )}
                            <div className="grid grid-cols-3 gap-1">
                                {submissions.map(recipe => (
                                    <RecipeGridItem 
                                        key={recipe.id} 
                                        recipe={recipe} 
                                        onClick={() => onSelectRecipe(recipe)}
                                    />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col h-full">
                            <div className="p-4 space-y-4">
                                {comments.map(comment => (
                                    <div key={comment.id} className="flex items-start space-x-3">
                                        <img src={comment.user.avatarUrl} alt={comment.user.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex-1">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <span className="text-sm font-bold text-gray-900">{comment.user.name}</span>
                                                <span className="text-xs text-gray-400">{comment.timestamp}</span>
                                            </div>
                                            <p className="text-sm text-gray-700">{comment.text}</p>
                                        </div>
                                    </div>
                                ))}
                                <div ref={commentsEndRef} />
                            </div>
                            
                            {/* Chat Input Placeholder Spacer because input is fixed */}
                            <div className="h-16"></div>
                        </div>
                    )}
                </div>
            </div>

            {/* Chat Input Fixed Bottom */}
            {activeTab === 'discussion' && isJoined && (
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-white border-t border-gray-200 flex items-center space-x-2 z-20">
                    <form onSubmit={handleSendMessage} className="flex-1 flex space-x-2">
                        <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder="Share a tip or ask a question..."
                            className="flex-1 border border-gray-300 rounded-full py-2 px-4 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm"
                        />
                        <button 
                            type="submit"
                            disabled={!chatInput.trim()}
                            className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            <svg className="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
                        </button>
                    </form>
                </div>
            )}
             
            {/* Not joined warning for chat */}
            {activeTab === 'discussion' && !isJoined && (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-200 text-center z-20">
                    <p className="text-sm text-gray-500">Join the challenge to participate in the discussion.</p>
                </div>
            )}

            {/* Reward Modal */}
            {showReward && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl text-center transform transition-all scale-100 animate-bounce-in relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"></div>
                        
                        <div className="mx-auto w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mb-6 relative">
                            <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-20 animate-ping"></div>
                            <svg className="w-12 h-12 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
                        </div>
                        
                        <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Challenge Completed!</h3>
                        <p className="text-gray-600 mb-6">Congratulations! You've earned the <span className="font-bold text-orange-600">"Chef's Kiss"</span> badge for completing this challenge.</p>
                        
                        <button 
                            onClick={() => setShowReward(false)}
                            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 rounded-xl hover:from-orange-600 hover:to-red-600 transition shadow-lg transform hover:scale-105"
                        >
                            Awesome!
                        </button>
                    </div>
                </div>
            )}

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl animate-slide-up">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Submit Your Dish</h3>
                            <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        
                        <form onSubmit={handleUploadSubmission}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Food Photo</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:bg-gray-50 transition cursor-pointer relative overflow-hidden h-40 flex flex-col items-center justify-center">
                                    {uploadImage ? (
                                        <img src={uploadImage} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                                    ) : (
                                        <>
                                            <svg className="mx-auto h-10 w-10 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                            <span className="mt-2 block text-sm font-medium text-orange-600">Tap to upload</span>
                                        </>
                                    )}
                                    <input type="file" onChange={handleImageChange} accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" />
                                </div>
                            </div>
                            
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Dish Name</label>
                                <input 
                                    type="text" 
                                    value={uploadTitle}
                                    onChange={(e) => setUploadTitle(e.target.value)}
                                    placeholder="e.g. My Spicy Noodles" 
                                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                />
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={!uploadImage || !uploadTitle}
                                className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Post Submission
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChallengeDetailScreen;