
document.addEventListener('DOMContentLoaded', () => {
    const puzzleContainer = document.getElementById('puzzle-container');
    const shuffleButton = document.getElementById('shuffle-button');
    const moveCounter = document.getElementById('move-counter');

    let tiles = [];
    let moves = 0;

    function createTiles() {
        puzzleContainer.innerHTML = '';
        tiles = [];
        for (let i = 1; i <= 8; i++) {
            const tile = document.createElement('div');
            tile.classList.add('puzzle-tile');
            tile.textContent = i;
            tiles.push({ element: tile, value: i, position: i - 1 });
        }
        const emptyTile = document.createElement('div');
        emptyTile.classList.add('puzzle-tile', 'empty');
        tiles.push({ element: emptyTile, value: null, position: 8 });
    }

    function shuffle() {
        moves = 0;
        moveCounter.textContent = moves;

        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }

        render();
    }

    function render() {
        puzzleContainer.innerHTML = '';
        tiles.forEach(tile => {
            puzzleContainer.appendChild(tile.element);
        });
    }

    function handleTileClick(clickedTile) {
        const emptyTile = tiles.find(tile => tile.value === null);
        const clickedIndex = tiles.indexOf(clickedTile);
        const emptyIndex = tiles.indexOf(emptyTile);

        const [clickedRow, clickedCol] = [Math.floor(clickedIndex / 3), clickedIndex % 3];
        const [emptyRow, emptyCol] = [Math.floor(emptyIndex / 3), emptyIndex % 3];

        if (Math.abs(clickedRow - emptyRow) + Math.abs(clickedCol - emptyCol) === 1) {
            [tiles[clickedIndex], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[clickedIndex]];
            moves++;
            moveCounter.textContent = moves;
            render();
            checkWin();
        }
    }

    function checkWin() {
        for (let i = 0; i < tiles.length - 1; i++) {
            if (tiles[i].value !== i + 1) {
                return;
            }
        }
        alert(`You won in ${moves} moves!`);
    }

    createTiles();
    shuffle();

    puzzleContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('puzzle-tile') && !e.target.classList.contains('empty')) {
            const clickedValue = parseInt(e.target.textContent);
            const clickedTile = tiles.find(tile => tile.value === clickedValue);
            handleTileClick(clickedTile);
        }
    });

    shuffleButton.addEventListener('click', shuffle);
});
