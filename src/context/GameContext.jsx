import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const GameContext = createContext();

export const useGame = () => useContext(GameContext);

// Starting state
export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useLocalStorage("gameState", {
    name: "",
    currentScene: "start",
    items: [],
    hp: 100  
  });

  // Sets player name
  const setName = (name) => {
    setGameState((prev) => ({
      ...prev,
      name,
    }));
  };

  // Adds item
  const addItem = (item) => {
    setGameState((prev) => ({
      ...prev,
      items: [...prev.items, item],
    }));
  };

  // Takes Damage from HP amount
  const takeDamage = (damage) => {
    setGameState((prev) => ({
      ...prev,
      hp: prev.hp - damage,
    }));
  };

  // Goes to specific scene
  const goToScene = (scene) => {
    setGameState((prev) => ({
      ...prev,
      currentScene: scene,
    }));
  };

  // Resets HP, items, and scene to start
  const resetGame = () => {
    setGameState({
      name: "",
      currentScene: "start",
      items: [],
      hp: 100
    });
  };

  return (
    <GameContext.Provider
      value={{ gameState, setName, addItem, takeDamage, goToScene, resetGame }}
    >
      {children}
    </GameContext.Provider>
  );
};
