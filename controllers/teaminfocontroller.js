const TeamInfo = require('../models/teaminfo');

exports.getTeamInfo = async (req, res) => {
    try {
        const info = await TeamInfo.get();
        res.json(info);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateTeamInfo = async (req, res) => {
    try {
        await TeamInfo.update(req.body);
        res.json({ message: 'Team information updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};