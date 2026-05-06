import { useState, useMemo, useEffect } from 'react';
import MealDetail from './components/MealDetail';

function App() {
  const [meals, setMeals] = useState<any[]>([])
  const [selectedMealId, setSelectedMealId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeals();
  }, [])

  const fetchMeals = async () => {
    try {
      const response = await fetch("https://api.freeapi.app/api/v1/public/meals");
      const result = await response.json();
      const mealData = result.data?.data || [];
      setMeals(mealData);
      if (mealData.length > 0) {
        setSelectedMealId(mealData[0].idMeal);
      }
    } catch (error) {
      console.error("Failed to fetch meals:", error);
    } finally {
      setLoading(false);
    }
  }

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const filteredMeals = useMemo(() => {
    return meals.filter(meal =>
      meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.strCategory.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [meals, searchQuery]);

  const selectedMeal = useMemo(() => {
    return meals.find(m => m.idMeal === selectedMealId);
  }, [meals, selectedMealId]);

  return (
    <div className={`app-shell theme-${theme}`}>
      <nav className="side-nav">
        <div className="brand">
          <div className="brand-header">
            <h1>Epicurean</h1>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'dark' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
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
        {loading ? (
          <div className="loading-state">
            <div className="loader"></div>
            <p>Gathering finest ingredients...</p>
          </div>
        ) : selectedMeal ? (
          <MealDetail
            meal={selectedMeal}
            isSideView={true}
          />
        ) : (
          <div className="empty-state">
            <p>No culinary masterpieces found.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
