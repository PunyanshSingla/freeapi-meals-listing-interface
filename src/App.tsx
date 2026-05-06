import React, { useState, useMemo } from 'react';
import MealGrid from './components/MealGrid';
import MealDetail from './components/MealDetail';
import { dummyMeals } from './data/meals';

function App() {
  const [selectedMealId, setSelectedMealId] = useState<string>(dummyMeals[0].idMeal);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const filteredMeals = useMemo(() => {
    return dummyMeals.filter(meal => 
      meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.strCategory.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const selectedMeal = useMemo(() => {
    return dummyMeals.find(m => m.idMeal === selectedMealId) || dummyMeals[0];
  }, [selectedMealId]);

  return (
    <div className={`app-shell theme-${theme}`}>
      <nav className="side-nav">
        <div className="brand">
          <div className="brand-header">
            <h1>Epicurean</h1>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'dark' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              )}
            </button>
          </div>
          <p>Curated Culinary Art</p>
        </div>
        
        <div className="search-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Search meals..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="meal-list-container">
          <div className="meal-list-header">
            <span>{filteredMeals.length} Creations</span>
          </div>
          <div className="compact-grid">
            {filteredMeals.map((meal) => (
              <div 
                key={meal.idMeal} 
                className={`compact-card ${selectedMealId === meal.idMeal ? 'active' : ''}`}
                onClick={() => setSelectedMealId(meal.idMeal)}
              >
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <div className="compact-info">
                  <h3>{meal.strMeal}</h3>
                  <span>{meal.strCategory}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </nav>
      
      <main className="main-content">
        <MealDetail 
          meal={selectedMeal} 
          isSideView={true}
        />
      </main>

      <style jsx global>{`
        :root {
          --sidebar-width: 400px;
          --transition-smooth: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .theme-dark {
          --bg-color: #000000;
          --sidebar-bg: #0a0a0a;
          --text-primary: #ffffff;
          --text-secondary: #888888;
          --border-color: rgba(255, 255, 255, 0.08);
          --card-hover: rgba(255, 255, 255, 0.04);
          --card-active: rgba(255, 255, 255, 0.08);
          --search-bg: rgba(255, 255, 255, 0.03);
          --accent-color: #ff6b6b;
        }

        .theme-light {
          --bg-color: #ffffff;
          --sidebar-bg: #f8f8f8;
          --text-primary: #1a1a1a;
          --text-secondary: #666666;
          --border-color: rgba(0, 0, 0, 0.08);
          --card-hover: rgba(0, 0, 0, 0.02);
          --card-active: rgba(0, 0, 0, 0.05);
          --search-bg: rgba(0, 0, 0, 0.02);
          --accent-color: #e63946;
        }

        .app-shell {
          display: flex;
          height: 100vh;
          overflow: hidden;
          background: var(--bg-color);
          color: var(--text-primary);
        }

        .side-nav {
          width: var(--sidebar-width);
          height: 100%;
          background: var(--sidebar-bg);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .brand-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .theme-toggle {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          transition: var(--transition-smooth);
        }

        .theme-toggle:hover {
          color: var(--text-primary);
          background: var(--card-hover);
        }

        .brand {
          padding: 2.5rem 2rem;
        }
        
        .brand h1 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .brand p {
          color: var(--text-secondary);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          margin-top: 0.2rem;
        }

        .search-box {
          margin: 0 1.5rem 2rem;
          background: var(--search-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          transition: var(--transition-smooth);
        }

        .search-box:focus-within {
          border-color: var(--text-secondary);
        }

        .search-box input {
          background: none;
          border: none;
          color: var(--text-primary);
          width: 100%;
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
          outline: none;
        }
        
        .search-box input::placeholder {
          color: var(--text-secondary);
          opacity: 0.5;
        }

        .meal-list-container {
          flex: 1;
          overflow-y: auto;
          padding: 0 1rem 2rem;
        }

        .meal-list-header {
          padding: 0 0.5rem 1rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .compact-grid {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .compact-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          border-radius: 12px;
          cursor: pointer;
          transition: var(--transition-smooth);
          border: 1px solid transparent;
        }

        .compact-card:hover {
          background: var(--card-hover);
        }

        .compact-card.active {
          background: var(--card-active);
          border-color: var(--border-color);
        }

        .compact-card img {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          object-fit: cover;
        }

        .compact-info h3 {
          font-size: 1rem;
          font-weight: 500;
          margin-bottom: 0.2rem;
          color: var(--text-primary);
        }

        .compact-info span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .main-content {
          flex: 1;
          height: 100%;
          overflow-y: auto;
          padding: 3rem 4rem;
        }

        @media (max-width: 1024px) {
          .app-shell {
            flex-direction: column;
          }
          .side-nav {
            width: 100%;
            height: auto;
            max-height: 400px;
          }
          .main-content {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
