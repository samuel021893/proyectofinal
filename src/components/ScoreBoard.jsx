import './ScoreBoard.css';

const ScoreBoard = ({ scores, gameMode }) => {
  return (
    <div className="scoreboard">
      <div className="score-item player-x">
        <span className="score-label">
          {gameMode === 'ai' ? 'Tú (X)' : 'Jugador X'}
        </span>
        <span className="score-value">{scores.X}</span>
      </div>
      <div className="score-item draws">
        <span className="score-label">Empates</span>
        <span className="score-value">{scores.draws}</span>
      </div>
      <div className="score-item player-o">
        <span className="score-label">
          {gameMode === 'ai' ? 'IA (O)' : 'Jugador O'}
        </span>
        <span className="score-value">{scores.O}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;