import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { mockRecipes } from '../services/mockData';
import type { Recipe } from '../types';

interface HomeScreenProps {
  onSelectRecipe: (recipe: Recipe) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectRecipe }) => {
  return (
    <div className="p-4 pt-10">
       <header className="py-4">
        <h1 className="text-3xl font-bold text-gray-900">Explore Recipes</h1>
        <p className="text-gray-500">Discover and share amazing recipes</p>
      </header>
      {mockRecipes.map((recipe) => (
        <RecipeCard 
          key={recipe.id} 
          recipe={recipe} 
          onClick={() => onSelectRecipe(recipe)}
        />
      ))}
    </div>
  );
};

export default HomeScreen;