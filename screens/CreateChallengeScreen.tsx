import React, { useState } from 'react';
import type { Challenge, DifficultyLevel } from '../types';
import { mockUsers } from '../services/mockData';

interface CreateChallengeScreenProps {
    onChallengeCreated: (challenge: Challenge) => void;
    onCancel: () => void;
}

const CreateChallengeScreen: React.FC<CreateChallengeScreenProps> = ({ onChallengeCreated, onCancel }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [durationDays, setDurationDays] = useState<number | ''>('');
    const [difficulty, setDifficulty] = useState<DifficultyLevel>('Beginner');
    const [isPrivate, setIsPrivate] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImagePreview(event.target?.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description || !durationDays || !imagePreview) {
            // Simple validation
            alert('Please fill out all fields and upload an image.');
            return;
        }

        const newChallenge: Challenge = {
            id: `c${Date.now()}`,
            title,
            description,
            timeFrame: `Ends in ${durationDays} days`,
            imageUrl: imagePreview,
            creator: mockUsers[0], // Assume current user is the creator
            participants: 1,
            difficulty,
            isPrivate,
        };

        onChallengeCreated(newChallenge);
    }

    const difficulties: { level: DifficultyLevel; description: string }[] = [
        { 
            level: 'Beginner', 
            description: 'Designed for users who are new to cooking or trying new techniques. Focus on learning and consistency.' 
        },
        { 
            level: 'Intermediate', 
            description: 'Suited for users who are comfortable in the kitchen and want to expand their skills through moderate complexity.' 
        },
        { 
            level: 'Advanced', 
            description: 'Intended for experienced cooks looking for creative or technical challenges like baking or multi-course meals.' 
        }
    ];

    return (
        <div className="p-4 pt-6 pb-24">
            <header className="py-4 flex items-center">
                 <button onClick={onCancel} className="mr-4">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                 </button>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">New Challenge</h1>
                    <p className="text-gray-500">Inspire the community</p>
                </div>
            </header>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Challenge Image</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="mx-auto h-48 w-full object-cover rounded-md" />
                            ) : (
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                            <div className="flex text-sm text-gray-600 justify-center">
                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none">
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Challenge Title</label>
                    <input 
                        type="text" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500" 
                        placeholder="e.g., Pasta Masterclass" 
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea 
                        rows={3} 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500" 
                        placeholder="What is this challenge about?" 
                    />
                </div>

                <div>
                    <label htmlFor="duration" className="block text-sm font-medium text-gray-700">Duration (Days)</label>
                    <input 
                        type="number" 
                        id="duration"
                        value={durationDays} 
                        onChange={(e) => setDurationDays(e.target.value ? parseInt(e.target.value) : '')} 
                        min="1"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500" 
                        placeholder="e.g., 7" 
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
                    <div className="space-y-3">
                        {difficulties.map((levelOption) => (
                            <div 
                                key={levelOption.level}
                                onClick={() => setDifficulty(levelOption.level)}
                                className={`cursor-pointer border rounded-lg p-3 flex items-start transition-colors ${difficulty === levelOption.level ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500' : 'border-gray-200 hover:border-orange-200'}`}
                            >
                                <div className={`h-4 w-4 mt-1 rounded-full border flex items-center justify-center ${difficulty === levelOption.level ? 'border-orange-500' : 'border-gray-400'}`}>
                                    {difficulty === levelOption.level && <div className="h-2 w-2 rounded-full bg-orange-500" />}
                                </div>
                                <div className="ml-3">
                                    <span className="block text-sm font-medium text-gray-900">{levelOption.level}</span>
                                    <span className="block text-xs text-gray-500 mt-0.5">{levelOption.description}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between py-2">
                    <div>
                        <label htmlFor="isPrivate" className="block text-sm font-medium text-gray-700">Private Challenge</label>
                        <p className="text-xs text-gray-500">Only visible to you and people you invite.</p>
                    </div>
                    <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                        <input 
                            type="checkbox" 
                            name="isPrivate" 
                            id="isPrivate" 
                            checked={isPrivate}
                            onChange={(e) => setIsPrivate(e.target.checked)}
                            className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer transition-transform duration-200 ease-in-out checked:translate-x-6 checked:border-orange-500"
                        />
                        <label htmlFor="isPrivate" className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-200 ${isPrivate ? 'bg-orange-500' : 'bg-gray-300'}`}></label>
                    </div>
                </div>
                
                <button type="submit" className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-xl hover:bg-orange-600 transition shadow-md">
                    Create Challenge
                </button>
            </form>
        </div>
    );
};

export default CreateChallengeScreen;