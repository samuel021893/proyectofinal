import { useState } from 'react';
import './App.css';
import Board from './components/Board';
import GameModeSelector from './components/GameModeSelector';
import ScoreBoard from './components/ScoreBoard';
import { useGame } from './hooks/useGame';

function App() {
  const [gameMode, setGameMode] = useState(null);
  
  const {
    squares,
    isXNext,
    winner,
    winningLine,
    isDraw,
    scores,
    isAiThinking,
    handleSquareClick,
    resetGame,
    resetScores
  } = useGame(gameMode);

  const handleModeSelect = (mode) => {
    setGameMode(mode);
    resetGame();
    resetScores();
  };

  const handleBackToMenu = () => {
    setGameMode(null);
    resetGame();
    resetScores();
  };

  if (!gameMode) {
    return (
      <div className="app">
        <h1 className="app-title">TRIKI</h1>
        <GameModeSelector onSelectMode={handleModeSelect} />
      </div>
    );
  }

  const getStatus = () => {
    if (winner) {
      if (gameMode === 'ai') {
        return winner === 'X' ? '¡Ganaste! 🎉' : '¡La IA ganó! 🤖';
      }
      return `¡Jugador ${winner} ganó! 🎉`;
    }
    if (isDraw) {
      return '¡Empate! 🤝';
    }
    if (isAiThinking) {
      return 'IA está pensando... 🤔';
    }
    if (gameMode === 'ai') {
      return isXNext ? 'Tu turno (X)' : 'Turno de la IA (O)';
    }
    return `Turno del jugador ${isXNext ? 'X' : 'O'}`;
  };

  return (
    <div className="app">
      <h1 className="app-title">TRIKI</h1>
      
      <ScoreBoard scores={scores} gameMode={gameMode} />
      
      <div className="game-status" style={{
        textAlign: 'center',
        fontSize: '1.3rem',
        fontWeight: 'bold',
        margin: '20px 0',
        color: winner ? '#27ae60' : isDraw ? '#f39c12' : '#333',
        minHeight: '40px'
      }}>
        {getStatus()}
      </div>

      <Board 
        squares={squares} 
        onSquareClick={handleSquareClick}
        winningLine={winningLine}
      />

      <div className="game-controls" style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
        marginTop: '20px',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={resetGame}
          style={{
            padding: '12px 30px',
            fontSize: '1rem',
            fontWeight: 'bold',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            transition: 'all 0.3s ease',
            boxShadow: '0 3px 10px rgba(102, 126, 234, 0.3)'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          Nueva Partida
        </button>
        <button 
          onClick={resetScores}
          style={{
            padding: '12px 30px',
            fontSize: '1rem',
            fontWeight: 'bold',
            background: '#f35588',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            transition: 'all 0.3s ease',
            boxShadow: '0 3px 10px rgba(243, 85, 136, 0.3)'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          Reiniciar Puntuación
        </button>
        <button 
          onClick={handleBackToMenu}
          style={{
            padding: '12px 30px',
            fontSize: '1rem',
            fontWeight: 'bold',
            background: '#95a5a6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            transition: 'all 0.3s ease',
            boxShadow: '0 3px 10px rgba(149, 165, 166, 0.3)'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          Cambiar Modo
        </button>
      </div>
    </div>
  );
}

export default App;