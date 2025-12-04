
import React, { useState } from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  const [isBookmarked, setIsBookmarked] = useState(recipe.isBookmarked);
  const [likes, setLikes] = useState(recipe.likes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };
  
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
      <div className="p-4 flex items-center">
        <img className="h-10 w-10 rounded-full object-cover" src={recipe.user.avatarUrl} alt={recipe.user.name} />
        <div className="ml-3">
          <p className="text-sm font-semibold text-gray-900">{recipe.user.name}</p>
          <p className="text-xs text-gray-500">{recipe.timestamp}</p>
        </div>
      </div>
      <img 
        className="w-full h-56 object-cover cursor-pointer" 
        src={recipe.imageUrl} 
        alt={recipe.title} 
        onClick={onClick}
      />
      <div className="p-4 cursor-pointer" onClick={onClick}>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{recipe.title}</h3>
        <p className="text-sm text-gray-600">
          Estimated <span className="font-semibold">{recipe.calories} calories</span>. {recipe.nutrients}
        </p>
      </div>
      <div className="px-4 pb-4 flex justify-between items-center">
        <div className="flex space-x-4">
          <button onClick={handleLike} className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition">
             <svg className={`w-6 h-6 ${isLiked ? 'text-red-500 fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z"></path></svg>
            <span className="text-sm font-medium">{likes}</span>
          </button>
          <button className="flex items-center space-x-1 text-gray-500 hover:text-orange-500 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            <span className="text-sm font-medium">{recipe.commentsCount}</span>
          </button>
        </div>
        <button onClick={handleBookmark}>
           <svg className={`w-6 h-6 ${isBookmarked ? 'text-orange-500 fill-current' : 'text-gray-400'} hover:text-orange-500 transition`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
