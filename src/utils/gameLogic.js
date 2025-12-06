// Combinaciones ganadoras
export const WINNING_COMBINATIONS = [
  [0, 1, 2], // fila 1
  [3, 4, 5], // fila 2
  [6, 7, 8], // fila 3
  [0, 3, 6], // columna 1
  [1, 4, 7], // columna 2
  [2, 5, 8], // columna 3
  [0, 4, 8], // diagonal 1
  [2, 4, 6], // diagonal 2
];

// Verificar si hay un ganador
export const checkWinner = (squares) => {
  for (let combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: combination };
    }
  }
  return null;
};

// Verificar si hay empate
export const checkDraw = (squares) => {
  return squares.every(square => square !== null);
};

// IA: Movimiento de la computadora (Minimax simplificado)
export const getBestMove = (squares, aiSymbol) => {
  const playerSymbol = aiSymbol === 'X' ? 'O' : 'X';

  // 1. Intentar ganar
  for (let i = 0; i < 9; i++) {
    if (squares[i] === null) {
      const testSquares = [...squares];
      testSquares[i] = aiSymbol;
      if (checkWinner(testSquares)) {
        return i;
      }
    }
  }

  // 2. Bloquear al jugador
  for (let i = 0; i < 9; i++) {
    if (squares[i] === null) {
      const testSquares = [...squares];
      testSquares[i] = playerSymbol;
      if (checkWinner(testSquares)) {
        return i;
      }
    }
  }

  // 3. Tomar el centro si está disponible
  if (squares[4] === null) {
    return 4;
  }

  // 4. Tomar una esquina
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter(i => squares[i] === null);
  if (availableCorners.length > 0) {
    return availableCorners[Math.floor(Math.random() * availableCorners.length)];
  }

  // 5. Tomar cualquier espacio disponible
  const availableSquares = squares
    .map((square, index) => square === null ? index : null)
    .filter(index => index !== null);
  
  return availableSquares[Math.floor(Math.random() * availableSquares.length)];
};