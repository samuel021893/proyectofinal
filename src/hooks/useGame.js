import { useState, useEffect, useRef } from 'react';
import { checkWinner, checkDraw, getBestMove } from '../utils/gameLogic';

export const useGame = (gameMode) => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [isAiThinking, setIsAiThinking] = useState(false);
  
  const aiMoveTimeoutRef = useRef(null);

  // Función para procesar el movimiento
  const processMove = (newSquares) => {
    // Verificar ganador
    const result = checkWinner(newSquares);
    if (result) {
      setWinner(result.winner);
      setWinningLine(result.line);
      setScores(prev => ({
        ...prev,
        [result.winner]: prev[result.winner] + 1
      }));
      return true;
    }

    // Verificar empate
    if (checkDraw(newSquares)) {
      setIsDraw(true);
      setScores(prev => ({
        ...prev,
        draws: prev.draws + 1
      }));
      return true;
    }

    return false;
  };

  // Click del jugador
  const handleSquareClick = (index) => {
    // Validaciones
    if (squares[index] || winner || isDraw || isAiThinking) {
      return;
    }

    if (gameMode === 'ai' && !isXNext) {
      return;
    }

    // Realizar movimiento
    const newSquares = [...squares];
    newSquares[index] = isXNext ? 'X' : 'O';
    setSquares(newSquares);

    // Verificar si hay ganador o empate
    const gameEnded = processMove(newSquares);
    
    if (!gameEnded) {
      // usar actualización funcional para evitar condiciones de carrera
      setIsXNext(prev => !prev);
    }
  };

  // Efecto para movimiento de la IA
  useEffect(() => {
    // Limpiar timeout anterior
    if (aiMoveTimeoutRef.current) {
      clearTimeout(aiMoveTimeoutRef.current);
    }

    // Solo hacer movimiento si es turno de la IA
    if (gameMode === 'ai' && !isXNext && !winner && !isDraw) {
      
      aiMoveTimeoutRef.current = setTimeout(() => {
        setIsAiThinking(true);
        const move = getBestMove(squares, 'O');
        
        if (move !== undefined && !squares[move]) {
          const newSquares = [...squares];
          newSquares[move] = 'O';
          setSquares(newSquares);

          // Verificar si la IA ganó o hay empate
          const gameEnded = processMove(newSquares);
          
          if (!gameEnded) {
            setIsXNext(true);
          }
        }
        
        setIsAiThinking(false);
      }, 500);
    }

    // Cleanup
    return () => {
      if (aiMoveTimeoutRef.current) {
        clearTimeout(aiMoveTimeoutRef.current);
      }
    };
  }, [gameMode, isXNext, winner, isDraw, squares]);

  // Reiniciar juego
  const resetGame = () => {
    if (aiMoveTimeoutRef.current) {
      clearTimeout(aiMoveTimeoutRef.current);
      // limpiar la referencia para evitar que quede un id antiguo
      aiMoveTimeoutRef.current = null;
    }
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
    setIsDraw(false);
    setIsAiThinking(false);
  };

  // Reiniciar puntuación
  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
  };

  return {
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
  };
};