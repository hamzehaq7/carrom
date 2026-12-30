const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Store players and their board assignments
const players = [];
const boardCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve rules page explicitly
app.get('/rules', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'rules.html'));
});

// Assign player to the board with the fewest players (max 5 per board)
function assignBoard() {
    let minBoard = 1;
    let minCount = boardCounts[1];

    for (let board = 2; board <= 6; board++) {
        if (boardCounts[board] < minCount && boardCounts[board] < 5) {
            minCount = boardCounts[board];
            minBoard = board;
        }
    }

    // If all boards are full (5 players each), return null
    if (boardCounts[minBoard] >= 5) {
        return null;
    }

    return minBoard;
}

// Register a new player
app.post('/api/register', (req, res) => {
    const { name } = req.body;

    if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'Name is required' });
    }

    // Check if name already exists
    if (players.find(p => p.name.toLowerCase() === name.toLowerCase())) {
        return res.status(400).json({ error: 'This name is already registered' });
    }

    const board = assignBoard();

    if (board === null) {
        return res.status(400).json({ error: 'All tables are full (5 players per table)' });
    }

    const player = {
        id: players.length + 1,
        name: name.trim(),
        board,
        registeredAt: new Date().toISOString()
    };

    players.push(player);
    boardCounts[board]++;

    console.log(`Registered: ${name} -> Board ${board}`);
    console.log('Board counts:', boardCounts);

    res.json({ board, playerId: player.id });
});

// Get all players (for admin/viewing)
app.get('/api/players', (req, res) => {
    res.json({ players, boardCounts });
});

// Get players by board
app.get('/api/players/:board', (req, res) => {
    const board = parseInt(req.params.board);
    const boardPlayers = players.filter(p => p.board === board);
    res.json({ board, players: boardPlayers, count: boardPlayers.length });
});

// Advance winners to next round
app.post('/api/advance', (req, res) => {
    const { winners, matches } = req.body;

    if (!winners || !Array.isArray(winners) || winners.length === 0) {
        return res.status(400).json({ error: 'Winners array is required' });
    }

    // Store winners in a separate array for next round
    const winnersData = winners.map(w => ({
        id: w.id,
        name: w.name,
        originalBoard: w.board,
        advancedAt: new Date().toISOString()
    }));

    // Store matches for next round
    const matchesData = matches ? matches.map(m => ({
        player1: m.player1,
        player2: m.player2,
        matchNumber: matches.indexOf(m) + 1
    })) : [];

    // For now, just store them and log
    // In a real implementation, you'd store this in a database or file
    console.log('Winners advanced to next round:', winnersData);
    console.log('Semifinal matches:', matchesData);

    res.json({
        message: `Advanced ${winners.length} players to next round`,
        winners: winnersData,
        matches: matchesData
    });
});

// Reset all data (for starting fresh)
app.post('/api/reset', (req, res) => {
    players.length = 0;
    for (let i = 1; i <= 6; i++) {
        boardCounts[i] = 0;
    }
    console.log('Reset all player data');
    res.json({ message: 'Reset successful' });
});

// For local development
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Carrom Night Dubai server running at http://localhost:${PORT}`);
        console.log(`Register players at http://localhost:${PORT}`);
    });
}

// Export for Vercel
module.exports = app;
