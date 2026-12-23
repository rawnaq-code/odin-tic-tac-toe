const Player = function(name, marker) {
    return {
        name,
        marker
    };
};

const Gameboard = (function() {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = function() {
        return board;
    };

    const placeMark = function(index, marker) {
        if (board[index] === "") {
            board[index] = marker;
            return true;
        }

        return false;
    };

    const resetBoard = function() {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return {
        getBoard,
        placeMark,
        resetBoard
    };
})();

const DisplayController = (function() {
    const cells = document.querySelectorAll(".cell");
    const status = document.querySelector("#game-status");
    const startButton = document.querySelector("#start-button");
    const playerOneInput = document.querySelector("#player-one");
    const playerTwoInput = document.querySelector("#player-two");

    const renderBoard = function(board, gameActive) {
        cells.forEach(function(cell, index) {
            cell.textContent = board[index];
            cell.disabled = !gameActive || board[index] !== "";

            cell.classList.remove("x-mark");
            cell.classList.remove("o-mark");

            if (board[index] === "X") {
                cell.classList.add("x-mark");
            } else if (board[index] === "O") {
                cell.classList.add("o-mark");
            }
        });
    };

    const updateStatus = function(message) {
        status.textContent = message;
    };

    const getPlayerNames = function() {
        let playerOneName = playerOneInput.value.trim();
        let playerTwoName = playerTwoInput.value.trim();

        if (playerOneName === "") {
            playerOneName = "Player 1";
        }

        if (playerTwoName === "") {
            playerTwoName = "Player 2";
        }

        return [playerOneName, playerTwoName];
    };

    cells.forEach(function(cell) {
        cell.addEventListener("click", function() {
            const index = Number(cell.dataset.index);
            GameController.playRound(index);
        });
    });

    startButton.addEventListener("click", function() {
        const playerNames = getPlayerNames();
        GameController.startGame(playerNames[0], playerNames[1]);
    });

    renderBoard(Gameboard.getBoard(), false);

    return {
        renderBoard,
        updateStatus
    };
})();

const GameController = (function() {
    let players = [];
    let activePlayer;
    let gameOver = true;

    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    const startGame = function(playerOneName, playerTwoName) {
        players = [
            Player(playerOneName, "X"),
            Player(playerTwoName, "O")
        ];

        activePlayer = players[0];
        gameOver = false;

        Gameboard.resetBoard();

        DisplayController.renderBoard(Gameboard.getBoard(), true);
        DisplayController.updateStatus(activePlayer.name + "'s turn (X)");
    };

    const checkWinner = function() {
        const board = Gameboard.getBoard();

        for (let i = 0; i < winningCombinations.length; i++) {
            const combination = winningCombinations[i];

            const a = combination[0];
            const b = combination[1];
            const c = combination[2];

            if (
                board[a] !== "" &&
                board[a] === board[b] &&
                board[b] === board[c]
            ) {
                return true;
            }
        }

        return false;
    };

    const switchPlayer = function() {
        if (activePlayer === players[0]) {
            activePlayer = players[1];
        } else {
            activePlayer = players[0];
        }
    };

    const playRound = function(index) {
        if (gameOver) {
            return;
        }

        const moveMade = Gameboard.placeMark(index, activePlayer.marker);

        if (!moveMade) {
            return;
        }

        DisplayController.renderBoard(Gameboard.getBoard(), true);

        if (checkWinner()) {
            gameOver = true;

            DisplayController.updateStatus(
                activePlayer.name + " wins!"
            );

            DisplayController.renderBoard(Gameboard.getBoard(), false);
            return;
        }

        if (!Gameboard.getBoard().includes("")) {
            gameOver = true;

            DisplayController.updateStatus("It's a tie!");
            DisplayController.renderBoard(Gameboard.getBoard(), false);
            return;
        }

        switchPlayer();

        DisplayController.updateStatus(
            activePlayer.name + "'s turn (" + activePlayer.marker + ")"
        );
    };

    return {
        startGame,
        playRound
    };
})();
