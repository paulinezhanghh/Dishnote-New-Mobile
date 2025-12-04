import React, { useState } from 'react';
import type { NavItem } from '../types';

interface CreatePostScreenProps {
    setActiveTab: (tab: NavItem) => void;
}

const CreatePostScreen: React.FC<CreatePostScreenProps> = ({ setActiveTab }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [ingredients, setIngredients] = useState([{ name: '', amount: '' }]);
    const [steps, setSteps] = useState(['']);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImagePreview(event.target?.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handleAddIngredient = () => {
        setIngredients([...ingredients, { name: '', amount: '' }]);
    };

     const handleAddStep = () => {
        setSteps([...steps, '']);
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to a server
        console.log('Submitting new post...');
        // On success, navigate back to home
        setActiveTab('Explore');
    }

    return (
        <div className="p-4 pt-10">
            <header className="py-4">
                <h1 className="text-3xl font-bold text-gray-900">New Recipe</h1>
                <p className="text-gray-500">Share your latest creation</p>
            </header>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="photo-upload" className="block text-sm font-medium text-gray-700">Photo</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="mx-auto h-48 w-auto rounded-md" />
                            ) : (
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                            <div className="flex text-sm text-gray-600">
                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none">
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Recipe Title</label>
                    <input type="text" name="title" id="title" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500" placeholder="e.g., Creamy Tomato Pasta" />
                </div>
                
                <div>
                    <h3 className="text-lg font-medium text-gray-900">Ingredients</h3>
                     {ingredients.map((ing, index) => (
                         <div key={index} className="flex space-x-2 mt-2">
                             <input type="text" placeholder="Amount" className="block w-1/3 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-sm"/>
                              <input type="text" placeholder="Ingredient Name" className="block w-2/3 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-sm"/>
                         </div>
                     ))}
                     <button type="button" onClick={handleAddIngredient} className="mt-2 text-sm font-medium text-orange-600 hover:text-orange-500">+ Add Ingredient</button>
                </div>
                
                <div>
                     <h3 className="text-lg font-medium text-gray-900">Steps</h3>
                     {steps.map((step, index) => (
                         <div key={index} className="flex items-start space-x-2 mt-2">
                             <span className="pt-2 text-sm font-bold text-gray-500">{index+1}.</span>
                             <textarea rows={2} placeholder="Describe this step..." className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-sm" />
                         </div>
                     ))}
                      <button type="button" onClick={handleAddStep} className="mt-2 text-sm font-medium text-orange-600 hover:text-orange-500">+ Add Step</button>
                </div>
                
                <button type="submit" className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-xl hover:bg-orange-600 transition">Post Recipe</button>
            </form>
        </div>
    );
};

export default CreatePostScreen;