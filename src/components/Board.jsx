import Square from './Square';
import './Board.css';

const Board = ({ squares, onSquareClick, winningLine }) => {
  return (
    <div className="board">
      {squares.map((square, index) => (
        <Square
          key={index}
          value={square}
          onClick={() => onSquareClick(index)}
          isWinning={winningLine && winningLine.includes(index)}
        />
      ))}
    </div>
  );
};

export default Board;