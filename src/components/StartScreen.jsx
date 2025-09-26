import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGame from "../hooks/useGame";

const StartScreen = () => {
  const [inputName, setInputName] = useState("");
  const { setName, resetGame } = useGame();
  const navigate = useNavigate();

  // Handles the Start Button
  const handleStart = () => {
    resetGame();          
    setName(inputName);
    navigate("/game");
  };
  
  // Start Screen
  return (
    <div className="screen">
      <h1 className='title'>ASWANG HUNTER</h1>
      {/* Name Input */}
      <input
        type="text"
        placeholder="Enter your name..."
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
      />
      <br />
      <button onClick={handleStart} disabled={!inputName.trim()}>
        Start Game
      </button>
    </div>
  );
};

export default StartScreen;
