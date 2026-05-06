import React from 'react';
import MealCard from './MealCard';
import { dummyMeals } from '../data/meals';
import './MealGrid.css';

interface MealGridProps {
  onMealSelect: (id: string) => void;
}

const MealGrid: React.FC<MealGridProps> = ({ onMealSelect }) => {
  return (
    <div className="meal-grid">
      {dummyMeals.map((meal) => (
        <MealCard 
          key={meal.idMeal} 
          meal={meal} 
          onClick={() => onMealSelect(meal.idMeal)} 
        />
      ))}
    </div>
  );
};

export default MealGrid;
