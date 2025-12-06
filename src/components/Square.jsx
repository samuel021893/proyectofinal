import './Square.css';

const Square = ({ value, onClick, isWinning }) => {
  return (
    <button 
      className={`square ${isWinning ? 'winning' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
    >
      {value && <span className={`symbol ${value}`}>{value}</span>}
    </button>
  );
};

export default Square;