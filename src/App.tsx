import { useGame } from './hooks/useGame';
import { Animal } from './components/Animal';
import { Food } from './components/Food';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const { target, count, gameState, feed, nextLevel, animalType, foodType, animalLabel } = useGame();

  const foodLabels: Record<string, string> = {
    banana: '香蕉',
    bone: '骨頭',
    fish: '魚仔',
    carrot: '紅蘿蔔',
    honey: '蜜糖',
    bamboo: '竹',
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-HK';
    
    // Find a female Cantonese voice
    const voices = window.speechSynthesis.getVoices();
    const cantoneseFemaleVoice = voices.find(v => 
      v.lang.includes('HK') && 
      (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('sin-ji') || v.name.toLowerCase().includes('tracy'))
    ) || voices.find(v => v.lang.includes('HK'));

    if (cantoneseFemaleVoice) {
      utterance.voice = cantoneseFemaleVoice;
    }
    
    // Motherly characteristics: slightly slower and slightly higher pitch
    utterance.rate = 0.9; 
    utterance.pitch = 1.1;
    
    window.speechSynthesis.speak(utterance);
  };

  const handleFeed = () => {
    feed();
    speak((count + 1).toString());
    
    if (count + 1 === target) {
      setTimeout(() => {
        speak('好叻呀！');
      }, 500);
    }
  };

  // Pre-load voices (Chrome requires this)
  window.speechSynthesis.getVoices();

  return (
    <div className="game-container">
      <h1 className="title">小小動物小助手</h1>
      
      <div className="target-display">
        需要餵: <span className="number">{target}</span>
      </div>

      <div className="stars-container">
        {Array.from({ length: target }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: i < count ? 1 : 0.5, opacity: i < count ? 1 : 0.3 }}
            className="star"
          >
            ⭐
          </motion.span>
        ))}
      </div>
      
      <div className="animal-area">
        <Animal type={animalType} isHappy={gameState === 'success'} />
      </div>

      <div className="food-area">
        <AnimatePresence mode="wait">
          {gameState === 'playing' ? (
            <motion.div
              key={`${animalType}-${foodType}`}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
            >
              <Food type={foodType} onFeed={handleFeed} />
              <p className="hint">將{foodLabels[foodType]}拖畀{animalLabel}啦！</p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="success-ui"
            >
              <div className="success-text">🎉 好叻呀！ 🎉</div>
              <button className="next-button" onClick={nextLevel}>下一關</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
