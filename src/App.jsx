import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [rounds, setRounds] = useState(0);
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);
  const [winnerMessage, setWinnerMessage] = useState("Awaiting first move...");
  const [currentPlay, setCurrentPlay] = useState(null);

  const handleClick = (move) => {
    const randomVal = Math.random();
    let compMove = "";
    if (randomVal < 0.33) {
      compMove = "Stone";
    } else if (randomVal < 0.67) {
      compMove = "Paper";
    } else {
      compMove = "Scissor";
    }

    let roundWinner = "";
    if (move === compMove) {
      roundWinner = "Tie";
    } else if (
      (move === "Stone" && compMove === "Scissor") ||
      (move === "Paper" && compMove === "Stone") ||
      (move === "Scissor" && compMove === "Paper")
    ) {
      roundWinner = "Player";
    } else {
      roundWinner = "Computer";
    }

    if (roundWinner === "Player") {
      setWinnerMessage("You win this round!");
      setStreak((s) => s + 1);
    } else if (roundWinner === "Computer") {
      setWinnerMessage("Computer wins.");
      setStreak(0);
    } else {
      setWinnerMessage("It's a draw.");
      setStreak(0);
    }

    setCurrentPlay({ user: move, computer: compMove });
    setRounds((r) => r + 1);
    
    // Add to history (newest first)
    setHistory((prev) => [
      { round: rounds + 1, user: move, computer: compMove, winner: roundWinner },
      ...prev
    ]);
  };

  const resetGame = () => {
    setRounds(0);
    setHistory([]);
    setStreak(0);
    setWinnerMessage("Awaiting first move...");
    setCurrentPlay(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Stone Paper Scissor</h1>
        <div className="stats">
          <span>Rounds: <strong>{rounds}</strong></span>
          <span>Streak: <strong>{streak}</strong></span>
        </div>
      </div>

      <div className="main-area">
        <div className="play-stage">
          {currentPlay ? (
            <div className="matchup">
              <div className="player-side">
                <span className="side-label">You</span>
                <div className="move-box">{currentPlay.user}</div>
              </div>
              <span className="vs">vs</span>
              <div className="player-side">
                <span className="side-label">Computer</span>
                <div className="move-box">{currentPlay.computer}</div>
              </div>
            </div>
          ) : (
            <div className="placeholder">Game is ready to play</div>
          )}
          <h2 className="winner-display">{winnerMessage}</h2>
        </div>

        <div className="controls">
          <button className="action-btn" onClick={() => handleClick("Stone")}>🪨 Stone</button>
          <button className="action-btn" onClick={() => handleClick("Paper")}>📄 Paper</button>
          <button className="action-btn" onClick={() => handleClick("Scissor")}>✂️ Scissor</button>
        </div>

        <button className="reset-btn" onClick={resetGame}>Reset Game</button>
      </div>

      <div className="history-section">
        <h3 className="history-title">Match History</h3>
        {history.length === 0 ? (
          <div className="empty-history">No moves yet</div>
        ) : (
          <ul className="history-list">
            {history.map((h, idx) => (
              <li key={idx} className="history-item">
                <span className="round-num">#{h.round}</span>
                <span className="history-matchup">{h.user} vs {h.computer}</span>
                <span className={
                  h.winner === "Player" ? "win-text" : 
                  h.winner === "Computer" ? "loss-text" : "draw-text"
                }>
                  {h.winner === "Tie" ? "Draw" : `${h.winner} won`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
