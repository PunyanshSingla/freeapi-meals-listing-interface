import React from 'react';
import './MealCard.css';

interface MealProps {
  meal: {
    idMeal: string;
    strMeal: string;
    strCategory: string;
    strArea: string;
    strMealThumb: string;
    strTags: string | null;
  };
  onClick: () => void;
}

const MealCard: React.FC<MealProps> = ({ meal, onClick }) => {
  return (
    <div className="meal-card" onClick={onClick}>
      <div className="image-container">
        <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
        <div className="overlay">
          <span className="category-badge">{meal.strCategory}</span>
        </div>
      </div>
      <div className="content">
        <div className="header-row">
          <h3>{meal.strMeal}</h3>
          <span className="area">{meal.strArea}</span>
        </div>
        {meal.strTags && (
          <div className="tags">
            {meal.strTags.split(',').slice(0, 2).map((tag, index) => (
              <span key={index} className="tag">#{tag.trim()}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MealCard;
