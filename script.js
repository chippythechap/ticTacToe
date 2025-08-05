const playGame = function (user1Name, user2Name) {
  const gameBoard = (function () {
    const board = [];
    const addMarker = (i, currentPlayer) => {
      if (i >= 0 && i <= 8 && board[i] === undefined) {
        console.log(typeof i);
        board[i] = currentPlayer.marker;
      } else {
        i = parseInt(
          prompt("Dieser Index ist schon vergeben. Gib einen Anderen ein: ")
        );
      }
      return board;
    };
    return { addMarker };
  })();

  const player = function (name, marker) {
    return { name, marker };
  };

  const user1 = player(user1Name, "x");
  const user2 = player(user2Name, "o");

  const controlGame = function () {
    let currentPlayer = user2;
    let hit = false;
    const playRound = function () {
      currentPlayer === user1
        ? (currentPlayer = user2)
        : (currentPlayer = user1);
      let i = parseInt(prompt("Welcher Index?: "));
      let board = gameBoard.addMarker(i, currentPlayer);
      console.log(board);
      if (
        board[i] !== undefined &&
        ((board[i] === board[i + 1] && board[i] === board[i - 1]) ||
          (board[i] === board[i + 1] && board[i] === board[i + 2]) ||
          (board[i] === board[i - 2] && board[i] === board[i - 1]) ||
          (board[i] === board[i + 2] && board[i] === board[i - 2]) ||
          (board[i] === board[i + 2] && board[i] === board[i + 4]) ||
          (board[i] === board[i - 2] && board[i] === board[i - 4]) ||
          (board[i] === board[i + 3] && board[i] === board[i - 3]) ||
          (board[i] === board[i + 3] && board[i] === board[i + 6]) ||
          (board[i] === board[i - 3] && board[i] === board[i - 6]))
      ) {
        hit = true;
      }
    };
    for (let i = 0; i < 10; i++) {
      if (i === 10) {
        console.log("Unentschieden!");
      } else if (!hit) {
        playRound();
      } else {
        console.log(`${currentPlayer.name} hat gewonnen!`);
        break;
      }
    }
  };

  return { controlGame };
};

const game1 = playGame("Jonas", "Henri");
game1.controlGame();
