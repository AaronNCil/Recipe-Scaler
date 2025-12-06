import React, { useState } from 'react';
import { ChefHat, Plus, Trash2 } from 'lucide-react';

export default function App() {
  const [originalServings, setOriginalServings] = useState(4);
  const [targetServings, setTargetServings] = useState(2);
  const [ingredients, setIngredients] = useState([
    { amount: 2, unit: 'cups', name: 'flour' },
    { amount: 1, unit: 'cup', name: 'sugar' },
    { amount: 3, unit: 'tbsp', name: 'butter' }
  ]);

  const scalingFactor = targetServings / originalServings;

  const addIngredient = () => {
    setIngredients([...ingredients, { amount: 1, unit: 'cup', name: '' }]);
  };

  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const updateIngredient = (index, field, value) => {
    const updated = [...ingredients];
    updated[index] = { ...updated[index], [field]: value };
    setIngredients(updated);
  };

  const formatAmount = (amount) => {
    const scaled = amount * scalingFactor;
    
    // Convert to fraction if close to common fractions
    const fractions = {
      0.125: '⅛',
      0.25: '¼',
      0.333: '⅓',
      0.5: '½',
      0.667: '⅔',
      0.75: '¾'
    };

    const whole = Math.floor(scaled);
    const decimal = scaled - whole;
    
    for (const [dec, frac] of Object.entries(fractions)) {
      if (Math.abs(decimal - parseFloat(dec)) < 0.02) {
        return whole > 0 ? `${whole} ${frac}` : frac;
      }
    }
    
    return scaled % 1 === 0 ? scaled.toString() : scaled.toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <ChefHat className="w-8 h-8 text-orange-600" />
            <h1 className="text-4xl font-bold text-gray-800">Recipe Scaler</h1>
          </div>
          <p className="text-gray-600">Adjust any recipe to your desired serving size</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Original Servings
              </label>
              <input
                type="number"
                min="1"
                value={originalServings}
                onChange={(e) => setOriginalServings(Number(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Servings
              </label>
              <input
                type="number"
                min="1"
                value={targetServings}
                onChange={(e) => setTargetServings(Number(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <p className="text-center text-lg">
              <span className="font-semibold text-gray-700">Scaling Factor:</span>
              <span className="ml-2 text-2xl font-bold text-orange-600">
                {scalingFactor.toFixed(2)}x
              </span>
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">Ingredients</h2>
              <button
                onClick={addIngredient}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Ingredient
              </button>
            </div>

            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="flex-1 grid grid-cols-3 gap-3">
                  <input
                    type="number"
                    step="0.125"
                    value={ing.amount}
                    onChange={(e) => updateIngredient(idx, 'amount', parseFloat(e.target.value) || 0)}
                    placeholder="Amount"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={ing.unit}
                    onChange={(e) => updateIngredient(idx, 'unit', e.target.value)}
                    placeholder="Unit"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={ing.name}
                    onChange={(e) => updateIngredient(idx, 'name', e.target.value)}
                    placeholder="Ingredient"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => removeIngredient(idx)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Scaled Recipe ({targetServings} servings)
          </h2>
          <div className="space-y-2">
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex items-center py-2 border-b border-gray-100 last:border-0">
                <span className="font-semibold text-orange-600 mr-2">
                  {formatAmount(ing.amount)}
                </span>
                <span className="text-gray-700">
                  {ing.unit} {ing.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}