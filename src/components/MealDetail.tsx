import React, { useEffect } from 'react';

interface MealDetailProps {
  meal: any;
  isSideView?: boolean;
}

const MealDetail: React.FC<MealDetailProps> = ({ meal }) => {
  useEffect(() => {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) mainContent.scrollTo(0, 0);
  }, [meal]);

  if (!meal) return null;

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push({ ingredient, measure });
      }
    }
    return ingredients;
  };

  const ingredients = getIngredients();

  return (
    <div className="meal-detail-view">
      <div className="detail-header-block">
        <div className="header-info">
          <div className="meta">
            <span className="accent-text">{meal.strArea}</span>
            <span className="separator">•</span>
            <span>{meal.strCategory}</span>
          </div>
          <h1 className="detail-title">{meal.strMeal}</h1>
          {meal.strTags && (
            <div className="detail-tags">
              {meal.strTags.split(',').map((tag: string, i: number) => (
                <span key={i} className="tag-pill">#{tag.trim()}</span>
              ))}
            </div>
          )}
        </div>
        
        <div className="header-actions">
          {meal.strYoutube && (
            <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Watch Tutorial
            </a>
          )}
          {meal.strSource && (
            <a href={meal.strSource} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">
              View Source
            </a>
          )}
        </div>
      </div>

      <div className="detail-main-image">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
      </div>

      <div className="info-grid">
        <div className="ingredients-pane">
          <div className="pane-title">
            <h2>Ingredients</h2>
            <span className="count">{ingredients.length} items</span>
          </div>
          <div className="ingredients-card">
            {ingredients.map((item, index) => (
              <div key={index} className="ingredient-row">
                <span className="item-name">{item.ingredient}</span>
                <span className="item-measure">{item.measure}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="instructions-pane">
          <div className="pane-title">
            <h2>Preparation</h2>
          </div>
          <div className="instructions-steps">
            {meal.strInstructions.split('\r\n').map((para: string, i: number) => (
              para.trim() && (
                <div key={i} className="step-block">
                  <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
                  <p>{para}</p>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetail;
