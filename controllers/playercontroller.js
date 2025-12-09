const Player = require('../models/player');

exports.getAllPlayers = async (req, res) => {
    try {
        const players = await Player.getAll();
        res.json(players);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPlayerById = async (req, res) => {
    try {
        const player = await Player.getById(req.params.id);
        if (player) {
            res.json(player);
        } else {
            res.status(404).json({ error: 'Player not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createPlayer = async (req, res) => {
    try {
        const id = await Player.create(req.body);
        res.status(201).json({ id, ...req.body });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updatePlayer = async (req, res) => {
    try {
        await Player.update(req.params.id, req.body);
        res.json({ message: 'Player updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deletePlayer = async (req, res) => {
    try {
        await Player.delete(req.params.id);
        res.json({ message: 'Player deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};