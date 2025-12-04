import React from 'react';
import type { Recipe } from '../types';

interface RecipeDetailScreenProps {
    recipe: Recipe;
    onBack: () => void;
}

const RecipeDetailScreen: React.FC<RecipeDetailScreenProps> = ({ recipe, onBack }) => {
    return (
        <div className="bg-white min-h-full flex flex-col relative">
            <div className="relative">
                <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-72 object-cover" />
                <button 
                    onClick={onBack} 
                    className="absolute top-10 left-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition shadow-sm"
                >
                    <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
            </div>

            <div className="flex-1 p-6 -mt-6 bg-white rounded-t-3xl relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">{recipe.title}</h1>
                        <div className="flex items-center space-x-2">
                            <img src={recipe.user.avatarUrl} alt={recipe.user.name} className="w-6 h-6 rounded-full object-cover" />
                            <span className="text-sm text-gray-600 font-medium">{recipe.user.name}</span>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500">{recipe.timestamp}</span>
                        </div>
                    </div>
                    <div className="flex space-x-3">
                        <button className="p-2 text-gray-400 hover:text-red-500 transition">
                            <svg className={`w-6 h-6 ${recipe.isBookmarked ? 'fill-current text-red-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-500 transition">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                        </button>
                    </div>
                </div>

                <div className="flex justify-between py-4 border-y border-gray-100 mb-6">
                    <div className="text-center">
                        <span className="block font-bold text-gray-900">{recipe.calories}</span>
                        <span className="text-xs text-gray-500">Calories</span>
                    </div>
                    <div className="text-center border-l border-gray-100 pl-4">
                        <span className="block font-bold text-gray-900">{recipe.ingredients.length}</span>
                        <span className="text-xs text-gray-500">Ingredients</span>
                    </div>
                    <div className="text-center border-l border-gray-100 pl-4">
                        <span className="block font-bold text-gray-900">{recipe.steps.length}</span>
                        <span className="text-xs text-gray-500">Steps</span>
                    </div>
                    <div className="text-center border-l border-gray-100 pl-4">
                        <span className="block font-bold text-gray-900">{recipe.likes}</span>
                        <span className="text-xs text-gray-500">Likes</span>
                    </div>
                </div>

                <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">Ingredients</h2>
                    <ul className="space-y-2">
                        {recipe.ingredients.map((ingredient, index) => (
                            <li key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                                <span className="text-gray-700 font-medium">{ingredient.name}</span>
                                <span className="text-gray-500 text-sm">{ingredient.amount}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">Instructions</h2>
                    <div className="space-y-4">
                        {recipe.steps.map((step, index) => (
                            <div key={index} className="flex">
                                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-0.5">
                                    {index + 1}
                                </div>
                                <p className="text-gray-600 leading-relaxed pt-1">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                {recipe.nutrients && (
                    <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                        <h3 className="text-sm font-bold text-blue-800 mb-1">Nutrition Info</h3>
                        <p className="text-sm text-blue-600">{recipe.nutrients}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecipeDetailScreen;
