import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import storyData from '../data/story.json';
import useGame from '../hooks/useGame';

const GameState = () => {
  const { gameState, addItem, takeDamage, goToScene } = useGame();
  const navigate = useNavigate();

  const currentScene = storyData[gameState.currentScene];
  const choices = currentScene.choices || [];

  // Goes to gameOver_hp when HP reaches 0
  useEffect(() => {
    if (gameState.hp <= 0) {
      navigate('/ending', { state: { type: "gameover", scene: "gameOver_hp" } });
    }

    // Navigates to + checks ending
    if (currentScene.isEnding) {
      navigate('/ending', { 
        state: { 
        type: currentScene.text.includes("GAME OVER") ? "gameover" : "goodEnding",
        scene: gameState.currentScene
        }
      });
    }
  }, [gameState, currentScene, navigate, goToScene]);

  // Denies choice if required item is unobtained
  const handleChoice = (choice) => {
    if (choice.requires && !gameState.items.includes(choice.requires)) {
      alert('You do not have the required item.');
      return;
    }

    // Checks if item is already in inventory, preventing looping item adding
    if (currentScene.onArrive?.addItem && !gameState.items.includes(currentScene.onArrive.addItem)) {
      addItem(currentScene.onArrive.addItem);
    }

    // Checks if takeDamage
    if (currentScene.onArrive?.takeDamage) {
      takeDamage(currentScene.onArrive.takeDamage);
    }

    goToScene(choice.to);
  };

  // Changes HP bar color based off health
  const getHpColor = () => {
    if (gameState.hp > 60) return 'green';
    if (gameState.hp > 30) return 'orange';
    return 'red';
  };

  return (
    <div className="game-container">

      {/* Player Name */}
      {gameState.name && <h2>{gameState.name}</h2>}

      {/* HP Bar */}
      <div className="hp-bar">
        <div
          className="hp-fill"
          style={{
            width: `${Math.max(gameState.hp, 0)}%`,
            background: getHpColor(),
          }}
        ></div>
      </div>
      <p style={{ color: getHpColor() }}>HP: {gameState.hp}</p>

      {/* Inventory */}
      <div className="inventory">
        <strong>Inventory:</strong>
        {gameState.items.length > 0 ? (
          <ul>
            {gameState.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>(Empty)</p>
        )}
      </div>

      {/* Story text */}
      <h1>{currentScene.text}</h1>

      {choices.length > 0 ? (
      choices
        .filter(choice => {
          // Hide if the player already has the item listed in hideIf
          if (choice.hideIf && gameState.items.includes(choice.hideIf)) {
         return false;
          }
          return true;
        })

        // Displays button choices
      .map((choice, index) => (
      <button
        key={index}
        onClick={() => handleChoice(choice)}
      >
        {choice.text}
      </button>
    ))
    // Unused failsafe I guess
    ) : (<p>No choices available.</p>
    )}
    </div>
  );
};

export default GameState;
