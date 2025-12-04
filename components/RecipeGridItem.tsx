import React from 'react';
import type { Recipe } from '../types';

const RecipeGridItem: React.FC<{ recipe: Recipe; onClick?: () => void }> = ({ recipe, onClick }) => (
    <div className="relative group cursor-pointer" onClick={onClick}>
        <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-32 object-cover rounded-md" />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md">
            <p className="text-white text-center font-bold px-2">{recipe.title}</p>
        </div>
    </div>
);

export default RecipeGridItem;
