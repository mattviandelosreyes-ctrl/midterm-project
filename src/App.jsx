import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';

import StartScreen from './components/StartScreen';
import GameState from './components/GameState';
import Ending from "./components/Ending";


function App() {
  return (
    <Router>
      <GameProvider>
        <Routes>
          <Route path="/" element={<StartScreen />} />
          <Route path="/game" element={<GameState />} />
          <Route path="/ending" element={<Ending />} />
        </Routes>
      </GameProvider>
    </Router>
  );
}

export default App;
