const Contact = require('../models/contact');

exports.getAllMessages = async (req, res) => {
    try {
        const messages = await Contact.getAll();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUnreadMessages = async (req, res) => {
    try {
        const messages = await Contact.getUnread();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.sendMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const id = await Contact.create(req.body);
        res.status(201).json({ 
            id, 
            message: 'Message sent successfully',
            ...req.body 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.markAsRead = async (req, res) => {
    try {
        await Contact.markAsRead(req.params.id);
        res.json({ message: 'Message marked as read' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};