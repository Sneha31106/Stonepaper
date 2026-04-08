import React, { useState } from 'react';
import './App.css';

function App() {
  // We use state to keep track of the choices and scores
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("Let's Play!");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  // This function runs when you click a button
  const playGame = (userSelection) => {
    // 1. Array of possible moves
    const moves = ["Stone", "Paper", "Scissor"];
    
    // 2. Computer makes a random choice
    const randomIndex = Math.floor(Math.random() * 3);
    const computerSelection = moves[randomIndex];

    // 3. Update choices in state
    setUserChoice(userSelection);
    setComputerChoice(computerSelection);

    // 4. Decide who wins
    if (userSelection === computerSelection) {
      setResult("It's a Draw! 🤝");
    } else if (
      (userSelection === "Stone" && computerSelection === "Scissor") ||
      (userSelection === "Paper" && computerSelection === "Stone") ||
      (userSelection === "Scissor" && computerSelection === "Paper")
    ) {
      setResult("You Win! 🎉");
      setUserScore(userScore + 1);
    } else {
      setResult("Computer Wins! 😿");
      setComputerScore(computerScore + 1);
    }
  };

  // Reset the game back to start
  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("Let's Play!");
    setUserScore(0);
    setComputerScore(0);
  };

  return (
    <div className="app-container">
      <h1>🪨 📄 ✂️</h1>
      <h1>Stone Paper Scissor</h1>

      <div className="score-board">
        <div className="score-item">
          <span className="score-label">You</span>
          <span className="score-number">{userScore}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Computer</span>
          <span className="score-number">{computerScore}</span>
        </div>
      </div>

      <div className="game-arena">
        <div className="choice-display">
          <span className="emoji">{userChoice === "Stone" ? "🪨" : userChoice === "Paper" ? "📄" : userChoice === "Scissor" ? "✂️" : "❓"}</span>
          <span className="choice-name">{userChoice || "Select"}</span>
        </div>

        <span className="vs-text">VS</span>

        <div className="choice-display">
          <span className="emoji">{computerChoice === "Stone" ? "🪨" : computerChoice === "Paper" ? "📄" : computerChoice === "Scissor" ? "✂️" : "❓"}</span>
          <span className="choice-name">{computerChoice || "Wait"}</span>
        </div>
      </div>

      <div className={`result-message ${result.includes("Win") ? 'win' : result.includes("Wins") ? 'lose' : 'draw'}`}>
        {result}
      </div>

      <div className="button-group">
        <button className="btn btn-stone" onClick={() => playGame("Stone")}>Stone</button>
        <button className="btn btn-paper" onClick={() => playGame("Paper")}>Paper</button>
        <button className="btn btn-scissor" onClick={() => playGame("Scissor")}>Scissor</button>
      </div>

      <button className="reset-link" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

export default App;
