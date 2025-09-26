import { useLocation, useNavigate } from "react-router-dom";
import useGame from "../hooks/useGame";
import storyData from "../data/story.json";

const Ending = () => {
  const { resetGame } = useGame();
  const navigate = useNavigate();
  const location = useLocation();

  // Get type and scene key
  const type = location.state?.type || "gameover";
  const sceneKey = location.state?.scene;

  // Look up scene text from story.json
  const endingScene = sceneKey ? storyData[sceneKey] : null;

  const handleRestart = () => {
    resetGame();
    navigate("/");
  };

  return (
    <div className="screen">
      {/* Check which style to display from ending*/}
      <h1 className={type === "goodEnding" ? "victory" : "gameover"}>
        {type === "goodEnding" ? "Victory!" : "Game Over"}
      </h1>

      {/* Display story text from .json */}
      {endingScene && <p>{endingScene.text}</p>}

      {/* Restart button */}
      <button onClick={handleRestart}>Play Again</button>
    </div>
  );
};

export default Ending;
