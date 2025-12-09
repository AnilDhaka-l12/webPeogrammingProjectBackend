const Match = require('../models/match');

exports.getAllMatches = async (req, res) => {
    try {
        const matches = await Match.getAll();
        res.json(matches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUpcomingMatches = async (req, res) => {
    try {
        const matches = await Match.getUpcoming();
        res.json(matches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPastMatches = async (req, res) => {
    try {
        const matches = await Match.getPast();
        res.json(matches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createMatch = async (req, res) => {
    try {
        const id = await Match.create(req.body);
        res.status(201).json({ id, ...req.body });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};