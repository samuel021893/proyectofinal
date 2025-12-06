import './GameModeSelector.css';

const GameModeSelector = ({ onSelectMode }) => {
  return (
    <div className="mode-selector">
      <h2>Selecciona el modo de juego</h2>
      <div className="mode-buttons">
        <button 
          className="mode-button player-vs-player"
          onClick={() => onSelectMode('pvp')}
        >
          <span className="mode-icon">👥</span>
          <span className="mode-title">2 Jugadores</span>
          <span className="mode-description">Juega con un amigo</span>
        </button>
        <button 
          className="mode-button player-vs-ai"
          onClick={() => onSelectMode('ai')}
        >
          <span className="mode-icon">🤖</span>
          <span className="mode-title">vs Computadora</span>
          <span className="mode-description">Reta a la IA</span>
        </button>
      </div>
    </div>
  );
};

export default GameModeSelector;