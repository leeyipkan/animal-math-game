import { useGame } from './hooks/useGame';
import { Animal } from './components/Animal';
import { Food } from './components/Food';
import './App.css';

function App() {
  const { target, count, gameState, feed, nextLevel } = useGame();

  const animalType = 'monkey';
  const foodType = 'banana';

  return (
    <div className="game-container">
      <h1>给小动物喂食</h1>
      <p>目标: {target} | 已喂: {count}</p>
      
      <div className="animal-area">
        <Animal type={animalType} isHappy={gameState === 'success'} />
      </div>

      <div className="food-area">
        {gameState === 'playing' ? (
          <Food type={foodType} onFeed={feed} />
        ) : (
          <button onClick={nextLevel}>下一关</button>
        )}
      </div>

      {gameState === 'success' && <div className="success-message">太棒了！你完成了！</div>}
    </div>
  );
}

export default App;
